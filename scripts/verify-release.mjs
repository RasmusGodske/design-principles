// What CI asks of a pull request about versions. The release is part of the pull request, so nobody (and no
// workflow) picks a version after the merge: this checks that the versions in the tree are the ones the keys
// require, against the base branch. Run it with `node scripts/verify-release.mjs --base origin/main`.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { splitFrontmatter } from '../cli/lib/frontmatter.mjs';
import { loadAll, parseRules } from '../cli/lib/model.mjs';
import { LEVELS, bump, compare, isVersion, maxLevel } from '../cli/lib/semver.mjs';
import { readChange, requiredLevel } from '../cli/lib/structure.mjs';
import { changedFiles as principleFiles, principleAt } from './principle-changes.mjs';

const git = (root, args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const gitShow = (root, ref, file) => {
  try {
    return git(root, ['show', `${ref}:${file}`]);
  } catch {
    return null;
  }
};

export function verifyRelease(root, base) {
  const errors = [];
  const changedFiles = git(root, ['diff', '--name-only', `${base}...HEAD`]).split('\n').filter(Boolean);
  const principles = loadAll(root);
  const levels = [];
  for (const p of principles) {
    if (p.hasNext) errors.push(`${p.name}: changes/next is still there; run \`npm run release:apply\` and commit the result (the release is part of the pull request)`);
    const mine = principleFiles(root, base, p.name, p.family);
    const baseDir = principleAt(root, base, p.name, p.family);
    const outside = mine.filter((f) => !f.startsWith('changes/'));
    const baseVersions = (baseDir === null ? '' : git(root, ['ls-tree', '-d', '--name-only', base, `${baseDir}/changes/`]))
      .split('\n').filter(Boolean).map((x) => path.basename(x)).filter(isVersion).sort(compare);
    const baseVersion = baseVersions.length ? baseVersions[baseVersions.length - 1] : null;
    for (const v of baseVersions) {
      const touched = mine.filter((f) => f.startsWith(`changes/${v}/`));
      if (touched.length) errors.push(`${p.name}: released version ${v} is frozen but ${touched[0]} changed`);
    }
    if (outside.length === 0 && p.version === baseVersion) continue;
    if (outside.length === 0) {
      errors.push(`${p.name}: version ${p.version} but nothing in the principle changed`);
      continue;
    }
    if (p.version === baseVersion || p.version === undefined) {
      errors.push(`${p.name}: the principle changed but its version is still ${baseVersion}; write changes/next/change.md and run \`npm run release:apply\``);
      continue;
    }
    const change = readChange(p.dir, p.version);
    if (!change) {
      errors.push(`${p.name}: ${p.version} has no change.md`);
      continue;
    }
    if (baseVersion === null) {
      if (p.version !== '1.0.0') errors.push(`${p.name}: a new principle is released as 1.0.0, not ${p.version}`);
      levels.push('minor');
      continue;
    }
    const baseRules = baseDir === null ? null : gitShow(root, base, `${baseDir}/rules.md`);
    const before = baseRules === null ? [] : parseRules(splitFrontmatter(baseRules).body).rules.map((r) => r.key);
    const required = requiredLevel(before, p.rules.map((r) => r.key));
    const proposed = change.data.bump;
    if (required === 'patch' && !proposed) errors.push(`${p.name}: the keys did not change, so the change file must propose \`bump: patch\` or \`bump: major\``);
    const level = maxLevel(required, proposed);
    const expected = bump(baseVersion, level);
    if (p.version !== expected) errors.push(`${p.name}: the version is ${p.version}, but the keys and the change file make it ${expected} (from ${baseVersion}); undo the release and run \`npm run release:apply\` once`);
    levels.push(level);
  }
  // The package: the highest of the principle bumps; a patch for anything else it ships; unchanged otherwise.
  const shipped = changedFiles.some((f) => /^(cli\/|skills\/|principles\/[^/]+$|principles\/[^/]+\/[^/]+$|\.claude-plugin\/|README\.md$|LICENSE$)/.test(f) && f !== '.claude-plugin/plugin.json');
  const basePkg = JSON.parse(gitShow(root, base, 'package.json') ?? '{"version":"0.0.0"}');
  // A change to the package itself, which no principle's keys show: changes/<version>/change.md at the root.
  let packageLevel = null;
  if (fs.existsSync(path.join(root, 'changes', 'next'))) errors.push('changes/next is still there; run `npm run release:apply` and commit the result (the release is part of the pull request)');
  const addedPackageChanges = changedFiles.filter((f) => /^changes\/[^/]+\/change\.md$/.test(f));
  const frozen = git(root, ['ls-tree', '-d', '--name-only', base, 'changes/']).split('\n').filter(Boolean).map((x) => path.basename(x)).filter(isVersion);
  for (const v of frozen) if (changedFiles.some((f) => f.startsWith(`changes/${v}/`))) errors.push(`package change ${v} is frozen but a file under changes/${v}/ changed`);
  for (const f of addedPackageChanges) {
    const v = f.split('/')[1];
    if (frozen.includes(v)) continue;
    const change = readChange(root, v);
    if (!isVersion(v)) errors.push(`${f}: a changes folder is a semantic version`);
    else if (!LEVELS.includes(change?.data.bump)) errors.push(`${f}: \`bump\` (patch, minor or major) says how much the package changes`);
    else packageLevel = maxLevel(packageLevel, change.data.bump);
  }
  const pkgLevel = levels.length || shipped || packageLevel ? maxLevel(...levels, shipped ? 'patch' : null, packageLevel) : null;
  const expectedPackage = pkgLevel ? bump(basePkg.version.split('-')[0], pkgLevel) : basePkg.version;
  for (const f of addedPackageChanges) {
    const v = f.split('/')[1];
    if (!frozen.includes(v) && isVersion(v) && v !== expectedPackage) errors.push(`${f}: this change makes the package ${expectedPackage}, not ${v}; undo the release and run \`npm run release:apply\` once`);
  }
  const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  for (const file of ['package.json', '.claude-plugin/plugin.json', 'principles.json']) {
    const v = read(file).version;
    if (v !== expectedPackage) errors.push(`${file}: the version is ${v}, but this change makes the package ${expectedPackage} (from ${basePkg.version}); run \`npm run release:apply\``);
  }
  const listed = read('principles.json').principles;
  for (const p of principles) if (listed[p.name] !== p.version) errors.push(`principles.json: ${p.name} is ${listed[p.name]} but the principle is ${p.version}`);
  return errors;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const root = process.env.DESIGN_PRINCIPLES_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const i = process.argv.indexOf('--base');
  const base = i > -1 ? process.argv[i + 1] : 'origin/main';
  let errors;
  try {
    errors = verifyRelease(root, base);
  } catch (error) {
    console.error(`Could not compare with ${base}: ${error.message}`);
    process.exit(1);
  }
  if (errors.length) {
    console.error(`VERSIONS: ${errors.length} problem(s)\n${errors.map((e) => `  - ${e}`).join('\n')}`);
    process.exit(1);
  }
  console.log('OK: the versions are the ones the keys require');
}
