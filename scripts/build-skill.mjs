#!/usr/bin/env node
// The standalone skill: one self-contained folder (SKILL.md plus principles/ as reference files, links rewritten so
// they resolve inside it), zipped as design-principles.skill with SKILL.md at the top level. A build output, never
// committed; every release attaches it to the GitHub release, and CI builds and checks it on every pull request.
//
//   node scripts/build-skill.mjs [--out <file>]     build it (default dist/design-principles.skill)
//   node scripts/build-skill.mjs --check [--out <file>]   build it, then open the zip and check it
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { splitFrontmatter } from '../cli/lib/frontmatter.mjs';
import { walk } from '../cli/lib/model.mjs';

/** The links of a markdown file that point at a file (not at a URL or an anchor), outside code fences. */
export function relativeLinks(text) {
  const links = [];
  let fenced = false;
  for (const line of text.split('\n')) {
    if (/^\s*```/.test(line)) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    for (const m of line.matchAll(/\]\(([^)\s]+)\)/g)) {
      const target = m[1].replace(/#.*$/, '');
      if (target && !/^(https?:|mailto:)/.test(target)) links.push(target);
    }
  }
  return links;
}

/** Build the zip from a checkout (or an installed package) root. Returns the path of the zip. */
export function buildSkill(root, outFile) {
  const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'design-principles-skill-'));
  const skill = fs.readFileSync(path.join(root, 'skills', 'design-principles', 'SKILL.md'), 'utf8');
  // In the repository the entry point reaches the principles two folders up; in the skill they are beside it.
  fs.writeFileSync(path.join(stage, 'SKILL.md'), skill.replaceAll('](../../principles/', '](principles/'));
  const from = path.join(root, 'principles');
  for (const file of walk(from)) {
    if (/(^|\/)changes\/[^/]+\/snapshot\//.test(file)) continue; // a frozen copy of a version: history, not a reference
    const target = path.join(stage, 'principles', file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(path.join(from, file), target);
  }
  fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
  fs.rmSync(outFile, { force: true });
  execFileSync('zip', ['-q', '-X', '-D', '-r', path.resolve(outFile), '.'], { cwd: stage });
  fs.rmSync(stage, { recursive: true });
  return outFile;
}

/** Open the zip and check it. Returns a list of problems (empty when it is a good skill). */
export function checkSkill(zipFile) {
  const problems = [];
  let entries;
  try {
    entries = execFileSync('unzip', ['-Z1', zipFile], { encoding: 'utf8' }).split('\n').filter(Boolean);
  } catch (error) {
    return [`${zipFile} does not open as a zip: ${error.message}`];
  }
  if (!entries.includes('SKILL.md')) return ['SKILL.md is not at the top level of the zip'];
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'design-principles-check-'));
  try {
    execFileSync('unzip', ['-q', zipFile, '-d', dir]);
    const { data } = splitFrontmatter(fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8'));
    if (data.name !== 'design-principles') problems.push('SKILL.md: frontmatter `name` must be design-principles');
    if (!data.description) problems.push('SKILL.md: frontmatter needs a `description`');
    for (const file of walk(dir).filter((f) => f.endsWith('.md'))) {
      for (const link of relativeLinks(fs.readFileSync(path.join(dir, file), 'utf8'))) {
        const target = path.resolve(dir, path.dirname(file), link);
        if (path.relative(dir, target).startsWith('..')) problems.push(`${file}: "${link}" leaves the skill`);
        else if (!fs.existsSync(target)) problems.push(`${file}: "${link}" does not resolve inside the skill`);
      }
    }
    if (!fs.existsSync(path.join(dir, 'principles', 'README.md'))) problems.push('principles/README.md is missing');
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
  return problems;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const root = process.env.DESIGN_PRINCIPLES_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const o = process.argv.indexOf('--out');
  const out = o > -1 ? process.argv[o + 1] : path.join(root, 'dist', 'design-principles.skill');
  buildSkill(root, out);
  if (process.argv.includes('--check')) {
    const problems = checkSkill(out);
    if (problems.length) {
      console.error(`SKILL: ${problems.length} problem(s)\n${problems.map((p) => `  - ${p}`).join('\n')}`);
      process.exit(1);
    }
    console.log(`OK: ${path.relative(process.cwd(), out)} opens, SKILL.md is at the top, every link resolves inside it`);
  } else console.log(out);
}
