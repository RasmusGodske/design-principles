#!/usr/bin/env node
// The mechanical release. Nobody picks a number by hand.
//
//   node scripts/release.mjs plan      print what the next release would be (JSON); exit 0 even when nothing changes
//   node scripts/release.mjs apply     write it: version folders, snapshots, principles.json, package and plugin versions
//   node scripts/release.mjs notes     print the notes of the version in package.json (from principles.json)
//
// The release is part of the pull request: whoever changes a principle writes changes/next/change.md and runs
// `npm run release:apply`, and commits the result. `--base <ref>` (default origin/main) says what "changed" means.
// CI (scripts/verify-release.mjs) refuses a pull request whose versions are not what the keys require.
//
// Versions follow the keys: a new principle starts at 1.0.0; a new rule key is a minor bump; a removed or
// renamed key is a major bump; a change to the text alone proposes patch or major in its change file and CI
// refuses anything lower than the keys require. The package version is major if any principle went major,
// else minor if any went minor (a new principle counts), else patch.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { splitFrontmatter } from '../cli/lib/frontmatter.mjs';
import { loadAll, parseRules, readText, walk } from '../cli/lib/model.mjs';
import { LEVELS, bump, maxLevel } from '../cli/lib/semver.mjs';
import { CHANGE_SECTIONS, readChange, requiredLevel } from '../cli/lib/structure.mjs';

const rank = (level) => LEVELS.indexOf(level);

/** Decide the release from the files on disk. `cliChanged` says whether anything shipped changed since the last release. */
export function plan(root, { cliChanged = false, baseVersion = null } = {}) {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const principles = [];
  const errors = [];
  for (const p of loadAll(root).filter((x) => x.hasNext)) {
    const change = readChange(p.dir, 'next');
    const description = change?.data.description ?? '';
    if (p.versions.length === 0) {
      principles.push({ name: p.name, from: null, to: '1.0.0', level: 'new', description });
      continue;
    }
    const snapshotRules = readText(path.join(p.dir, 'changes', p.version, 'snapshot', 'rules.md'));
    const before = snapshotRules === null ? [] : parseRules(splitFrontmatter(snapshotRules).body).rules.map((r) => r.key);
    const required = requiredLevel(before, p.rules.map((r) => r.key));
    const proposed = change?.data.bump;
    if (required === 'patch' && !proposed) errors.push(`${p.name}: the keys did not change, so the change file must propose \`bump: patch\` or \`bump: major\``);
    if (required === 'patch' && proposed === 'minor') errors.push(`${p.name}: \`minor\` is for added keys; the keys did not change (patch or major)`);
    if (proposed && rank(proposed) < rank(required)) errors.push(`${p.name}: the keys require a ${required} bump; the change file proposes ${proposed}`);
    const level = maxLevel(required, proposed);
    principles.push({ name: p.name, from: p.version, to: bump(p.version, level), level, description });
  }
  // A change to the package itself (its layout, say) that no principle's keys show: changes/next/change.md at the root.
  const packageChange = readChange(root, 'next');
  if (packageChange) {
    for (const section of CHANGE_SECTIONS) if (!packageChange.headings.includes(section)) errors.push(`changes/next/change.md: missing section "## ${section}"`);
    if (!packageChange.data.description || typeof packageChange.data.description !== 'string') errors.push('changes/next/change.md: frontmatter needs a one-line `description`');
    if (!LEVELS.includes(packageChange.data.bump)) errors.push('changes/next/change.md: `bump` (patch, minor or major) says how much the package changes');
  }
  let level = null;
  for (const x of principles) level = maxLevel(level, x.level === 'new' ? 'minor' : x.level);
  if (packageChange && LEVELS.includes(packageChange.data.bump)) level = maxLevel(level, packageChange.data.bump);
  if (!level && cliChanged) level = 'patch';
  return {
    current: baseVersion ?? pkg.version,
    next: level ? bump((baseVersion ?? pkg.version).split('-')[0], level) : null,
    level,
    principles,
    package: packageChange ? { description: packageChange.data.description, bump: packageChange.data.bump } : null,
    errors,
  };
}

function copyTree(from, to, skipTop = []) {
  for (const file of walk(from, skipTop)) {
    fs.mkdirSync(path.dirname(path.join(to, file)), { recursive: true });
    fs.copyFileSync(path.join(from, file), path.join(to, file));
  }
}

/** Write the release into the tree. Returns the plan. */
export function apply(root, options = {}) {
  const result = plan(root, options);
  if (result.errors.length) throw new Error(result.errors.join('\n'));
  if (!result.next) return result;
  for (const x of result.principles) {
    const dir = loadAll(root).find((p) => p.name === x.name).dir;
    const target = path.join(dir, 'changes', x.to);
    fs.mkdirSync(target, { recursive: true });
    fs.renameSync(path.join(dir, 'changes', 'next', 'change.md'), path.join(target, 'change.md'));
    fs.rmSync(path.join(dir, 'changes', 'next'), { recursive: true });
    copyTree(dir, path.join(target, 'snapshot'), ['changes']);
  }
  if (result.package) {
    const target = path.join(root, 'changes', result.next);
    fs.mkdirSync(target, { recursive: true });
    fs.renameSync(path.join(root, 'changes', 'next', 'change.md'), path.join(target, 'change.md'));
    fs.rmSync(path.join(root, 'changes', 'next'), { recursive: true });
  }
  const versions = Object.fromEntries(loadAll(root).map((p) => [p.name, p.version]));
  const changed = result.principles.map(({ name, from, to, description }) => ({ name, from, to, description }));
  fs.writeFileSync(path.join(root, 'principles.json'), `${JSON.stringify({ version: result.next, ...(result.package ? { package: result.package.description } : {}), principles: versions, changed }, null, 2)}\n`);
  for (const file of ['package.json', path.join('.claude-plugin', 'plugin.json')]) {
    const full = path.join(root, file);
    const json = JSON.parse(fs.readFileSync(full, 'utf8'));
    json.version = result.next;
    fs.writeFileSync(full, `${JSON.stringify(json, null, 2)}\n`);
  }
  return result;
}

export function notes(result) {
  const lines = [`Design principles ${result.next ?? result.version}`, ''];
  const list = result.principles ?? [];
  if (result.package) lines.push(result.package, '');
  for (const x of list) lines.push(`- **${x.name}** ${x.from ?? 'new'} → ${x.to}: ${x.description}`);
  if (list.length === 0 && !result.package) lines.push('- The command line tool and packaging changed; no principle changed.');
  return lines.join('\n');
}

/** Has anything the package ships changed against the base ref (the pull request's base)? */
export function shippedChangedSince(root, base) {
  try {
    const out = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`, '--', 'cli', 'skills', 'principles', '.claude-plugin', 'README.md', 'LICENSE'], { cwd: root, encoding: 'utf8' });
    // A file inside a principle's folder is that principle's change (it bumps its own version); the indexes beside the folders (principles/README.md and each family's) are the package's.
    return out.split('\n').some((f) => f && f !== '.claude-plugin/plugin.json' && !/^principles\/[^/]+\/[^/]+\//.test(f));
  } catch {
    return false; // no base to compare with: the keys alone decide
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const root = process.env.DESIGN_PRINCIPLES_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const command = process.argv[2];
  const baseIndex = process.argv.indexOf('--base');
  const base = baseIndex > -1 ? process.argv[baseIndex + 1] : 'origin/main';
  let baseVersion = null;
  try {
    baseVersion = JSON.parse(execFileSync('git', ['show', `${base}:package.json`], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })).version;
  } catch {
    // no base ref: the version on disk is the base
  }
  const options = { cliChanged: shippedChangedSince(root, base), baseVersion };
  try {
    if (command === 'plan') {
      const result = plan(root, options);
      console.log(JSON.stringify(result, null, 2));
      process.exit(result.errors.length ? 1 : 0);
    } else if (command === 'apply') {
      const result = apply(root, options);
      console.log(JSON.stringify(result, null, 2));
    } else if (command === 'notes') {
      const file = JSON.parse(fs.readFileSync(path.join(root, 'principles.json'), 'utf8'));
      console.log(notes({ version: file.version, package: file.package, principles: file.changed }));
    } else {
      console.error('usage: release.mjs plan|apply|notes [--base <ref>]');
      process.exit(2);
    }
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
