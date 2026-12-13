#!/usr/bin/env node
// The mechanical release. Nobody picks a number by hand.
//
//   node scripts/release.mjs plan      print what the next release would be (JSON); exit 0 even when nothing changes
//   node scripts/release.mjs apply     write it: version folders, snapshots, principles.json, package and plugin versions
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
import { loadAll, parseRules, principlesDir, readText, walk } from '../cli/lib/model.mjs';
import { LEVELS, bump, maxLevel } from '../cli/lib/semver.mjs';
import { readChange, requiredLevel } from '../cli/lib/structure.mjs';

const rank = (level) => LEVELS.indexOf(level);

/** Decide the release from the files on disk. `cliChanged` says whether anything shipped changed since the last release. */
export function plan(root, { cliChanged = false } = {}) {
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
  let level = null;
  for (const x of principles) level = maxLevel(level, x.level === 'new' ? 'minor' : x.level);
  if (!level && cliChanged) level = 'patch';
  return {
    current: pkg.version,
    next: level ? bump(pkg.version.split('-')[0], level) : null,
    level,
    principles,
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
    const dir = path.join(principlesDir(root), x.name);
    const target = path.join(dir, 'changes', x.to);
    fs.mkdirSync(target, { recursive: true });
    fs.renameSync(path.join(dir, 'changes', 'next', 'change.md'), path.join(target, 'change.md'));
    fs.rmSync(path.join(dir, 'changes', 'next'), { recursive: true });
    copyTree(dir, path.join(target, 'snapshot'), ['changes']);
  }
  const versions = Object.fromEntries(loadAll(root).map((p) => [p.name, p.version]));
  fs.writeFileSync(path.join(root, 'principles.json'), `${JSON.stringify({ version: result.next, principles: versions }, null, 2)}\n`);
  for (const file of ['package.json', path.join('.claude-plugin', 'plugin.json')]) {
    const full = path.join(root, file);
    const json = JSON.parse(fs.readFileSync(full, 'utf8'));
    json.version = result.next;
    fs.writeFileSync(full, `${JSON.stringify(json, null, 2)}\n`);
  }
  return result;
}

export function notes(result) {
  const lines = [`Design principles ${result.next}`, ''];
  for (const x of result.principles) lines.push(`- **${x.name}** ${x.from ?? 'new'} → ${x.to}: ${x.description}`);
  if (result.principles.length === 0) lines.push('- The command line tool and packaging changed; no principle changed.');
  return lines.join('\n');
}

/** Has anything the package ships changed since the tag of the current version? */
export function shippedChangedSince(root, tag) {
  try {
    const out = execFileSync('git', ['diff', '--name-only', tag, 'HEAD', '--', 'cli', 'skills', '.claude-plugin', 'README.md', 'LICENSE'], { cwd: root, encoding: 'utf8' });
    return out.split('\n').some((f) => f && f !== '.claude-plugin/plugin.json');
  } catch {
    return true; // no tag yet: treat as changed
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const command = process.argv[2];
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const options = { cliChanged: shippedChangedSince(root, `v${pkg.version}`) };
  try {
    if (command === 'plan') {
      const result = plan(root, options);
      console.log(JSON.stringify(result, null, 2));
      process.exit(result.errors.length ? 1 : 0);
    } else if (command === 'apply') {
      const result = apply(root, options);
      if (result.next) fs.writeFileSync(path.join(root, 'release-notes.md'), `${notes(result)}\n`);
      console.log(JSON.stringify(result, null, 2));
    } else {
      console.error('usage: release.mjs plan|apply');
      process.exit(2);
    }
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
