// The structural checks: what must be true of the principles, whatever they say.
// Used by scripts/check-structure.mjs (CI) and by the CLI's `check` command.
import fs from 'node:fs';
import path from 'node:path';
import { splitFrontmatter } from './frontmatter.mjs';
import { ENFORCEMENT_SECTIONS, FAMILIES, KEY_PATTERN, loadAll, parseEnforcementIndex, parseRules, principlesDir, readText, walk } from './model.mjs';
import { LEVELS, isVersion, maxLevel } from './semver.mjs';

/** A rule's README carries these once any stack has a written page for it (the idea and the why are "What it checks" and "Why"). */
export const PROVEN_README_SECTIONS = ['A breach, and the known exceptions', 'The baseline', 'Proving the check works'];
export const PAGE_STATUSES = ['written', 'carried-by-readme', 'not-written-yet'];
const MAX_SKETCH_LINES = 30;

/**
 * The shape of a stack page `enforcement/<key>/<stack>.md`. It is written (a check was built and proven in that
 * stack: `## Approaches` with one `### <name>` per way, each saying when to pick it, its trade-offs and a short
 * sketch, then `## Pitfalls`), `carried-by-readme` (the rule is enforced the same way in every stack, so its README holds the
 * whole check and the page only says `## In this stack`: where the folders are and what the names are), or an honest stub (`status: not-written-yet`: the idea and `## Not written yet`, no code).
 * Returns the problems, and the page's status.
 */
export function checkStackPage(text) {
  const { data, body, hasFrontmatter } = splitFrontmatter(text);
  const problems = [];
  const status = hasFrontmatter ? data.status : undefined;
  if (!PAGE_STATUSES.includes(status)) return { status: null, problems: [`frontmatter \`status\` is ${PAGE_STATUSES.join(' or ')}`] };
  const lines = body.split('\n');
  const headings = lines.filter((l) => /^##\s/.test(l)).map((l) => l.replace(/^##\s+/, '').trim());
  const fences = [];
  let open = null;
  for (const l of lines) {
    if (/^```/.test(l)) {
      if (open === null) open = 0;
      else {
        fences.push(open);
        open = null;
      }
    } else if (open !== null) open += 1;
  }
  if (status === 'not-written-yet') {
    if (!headings.includes('The idea')) problems.push('a stub says the idea: "## The idea"');
    if (!headings.includes('Not written yet')) problems.push('a stub says "## Not written yet"');
    if (fences.length) problems.push('a stub has no code: a snippet would pretend to be a guide');
    return { status, problems };
  }
  if (status === 'carried-by-readme') {
    if (!headings.includes('In this stack')) problems.push('a page carried by the README says "## In this stack"');
    return { status, problems };
  }
  const a = headings.indexOf('Approaches');
  const b = headings.indexOf('Pitfalls');
  if (a === -1) problems.push('a written page has "## Approaches"');
  if (b === -1) problems.push('a written page has "## Pitfalls"');
  if (a !== -1 && b !== -1 && b < a) problems.push('"## Approaches" comes before "## Pitfalls"');
  if (a !== -1) {
    const section = body.split(/^##\s+Approaches\s*$/m)[1]?.split(/^##\s/m)[0] ?? '';
    const approaches = section.split(/^###\s+/m).slice(1);
    if (approaches.length === 0) problems.push('"## Approaches" has at least one "### <name of the approach>"');
    for (const approach of approaches) {
      const name = approach.split('\n')[0].trim();
      if (!/\*\*When to pick it\.\*\*/.test(approach)) problems.push(`approach "${name}" says **When to pick it.**`);
      if (!/\*\*Trade-offs\.\*\*/.test(approach)) problems.push(`approach "${name}" says **Trade-offs.**`);
      if (!/^```/m.test(approach)) problems.push(`approach "${name}" has a short sketch in a code block`);
    }
  }
  for (const n of fences) if (n > MAX_SKETCH_LINES) problems.push(`a sketch is short (at most ${MAX_SKETCH_LINES} lines), not a copy of a real check (${n} lines)`);
  return { status, problems };
}

export const CHANGE_SECTIONS = ['What changed', 'Why', 'How to migrate', 'How to enforce'];


/**
 * What the keys alone require of a principle's version bump, from the newest snapshot's rules to the rules now.
 * A new principle is a minor bump of the package and starts at 1.0.0; a new key is minor; a key that
 * disappeared from the rules (removed, renamed, or moved to retired) is major.
 */
export function requiredLevel(previousKeys, currentKeys) {
  if (previousKeys === null) return null; // a new principle: 1.0.0, no bump
  const before = new Set(previousKeys);
  const now = new Set(currentKeys);
  if ([...before].some((k) => !now.has(k))) return 'major';
  if ([...now].some((k) => !before.has(k))) return 'minor';
  return 'patch';
}

export function readChange(principleDir, folder) {
  const file = path.join(principleDir, 'changes', folder, 'change.md');
  const text = readText(file);
  if (text === null) return null;
  const { data, body, hasFrontmatter } = splitFrontmatter(text);
  const headings = [...body.matchAll(/^##\s+(.*?)\s*$/gm)].map((m) => m[1]);
  return { file, data, body, hasFrontmatter, headings };
}

function sameFiles(dirA, dirB, skipA = [], skipB = []) {
  const a = walk(dirA, skipA);
  const b = walk(dirB, skipB);
  const problems = [];
  for (const f of a) if (!b.includes(f)) problems.push(`${f} is only in the root`);
  for (const f of b) if (!a.includes(f)) problems.push(`${f} is only in the snapshot`);
  for (const f of a.filter((x) => b.includes(x))) {
    if (!fs.readFileSync(path.join(dirA, f)).equals(fs.readFileSync(path.join(dirB, f)))) problems.push(`${f} differs`);
  }
  return problems;
}

/**
 * Run every structural check. `changed` (optional) is the list of principle names whose files changed
 * against the base branch; each of them must carry changes/next/change.md.
 */
export function checkStructure(packageRoot, { changed = null } = {}) {
  const errors = [];
  const fail = (where, message) => errors.push(`${where}: ${message}`);
  const principles = loadAll(packageRoot);
  const names = principles.map((p) => p.name);
  const root = principlesDir(packageRoot);
  const seenKeys = new Map();

  // 0. Families: principles/<family>/<principle>/, each family with an index, no principle outside a family, no name twice.
  if (fs.existsSync(root)) {
    for (const e of fs.readdirSync(root, { withFileTypes: true })) {
      if (e.isDirectory() && !FAMILIES.includes(e.name)) fail(`principles/${e.name}`, `a folder under principles/ is a family (${FAMILIES.join(', ')}); a principle lives in principles/<family>/<principle>/`);
    }
  }
  for (const family of FAMILIES) {
    const dir = path.join(root, family);
    if (!fs.existsSync(dir)) continue;
    if (!fs.existsSync(path.join(dir, 'README.md'))) fail(`principles/${family}`, 'README.md is missing (the family index: its table, which lens when, how they relate)');
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && !fs.existsSync(path.join(dir, e.name, 'README.md'))) fail(`principles/${family}/${e.name}`, 'README.md is missing: a folder in a family is a principle');
    }
  }
  for (const name of new Set(names)) if (names.filter((n) => n === name).length > 1) fail(`principles/*/${name}`, 'a principle name is used in two families; a key names the principle only, so the name is unique');

  for (const p of principles) {
    const rel = path.relative(packageRoot, p.dir);

    // 1. Rules: present, well formed, prefixed with the principle's name, unique, never reused.
    if (p.rulesText === null) {
      fail(rel, 'rules.md is missing (every principle lists its rules, one stable key each)');
    } else {
      for (const problem of p.ruleProblems) fail(`${rel}/rules.md`, problem);
      if (p.rules.length === 0) fail(`${rel}/rules.md`, 'no rules listed under "## Rules"');
      const all = [...p.rules.map((r) => ({ ...r, retired: false })), ...p.retired.map((r) => ({ ...r, retired: true }))];
      for (const r of all) {
        if (!KEY_PATTERN.test(r.key)) fail(`${rel}/rules.md`, `"${r.key}" is not a key (lowercase words and hyphens, "<principle>.<rule>")`);
        else if (!r.key.startsWith(`${p.name}.`)) fail(`${rel}/rules.md`, `"${r.key}" must be prefixed with "${p.name}."`);
        if (seenKeys.has(r.key)) fail(`${rel}/rules.md`, `key "${r.key}" is used twice (also in ${seenKeys.get(r.key)}); a key is never reused`);
        else seenKeys.set(r.key, rel);
        if (r.statement.length < 12) fail(`${rel}/rules.md`, `"${r.key}" has no clear statement`);
      }
      for (const r of p.retired) if (!/retired/i.test(r.statement)) fail(`${rel}/rules.md`, `retired key "${r.key}" must say it is retired and why`);
    }

    // 2. Enforcement: every live key sorted once, a folder per key that is checked or reviewed.
    const indexPath = path.join(p.dir, 'enforcement', 'index.md');
    const indexText = readText(indexPath);
    if (indexText === null) {
      fail(rel, 'enforcement/index.md is missing (sort every rule into easy to check, needs review, not worth enforcing)');
    } else {
      const { bySection, problems } = parseEnforcementIndex(splitFrontmatter(indexText).body);
      for (const problem of problems) fail(`${rel}/enforcement/index.md`, problem);
      const listed = Object.values(bySection).flat();
      const live = p.rules.map((r) => r.key);
      for (const k of live) {
        const count = listed.filter((x) => x === k).length;
        if (count === 0) fail(`${rel}/enforcement/index.md`, `rule "${k}" is not sorted into any of: ${Object.values(ENFORCEMENT_SECTIONS).join(' / ')}`);
        if (count > 1) fail(`${rel}/enforcement/index.md`, `rule "${k}" is listed ${count} times`);
      }
      for (const k of new Set(listed)) if (!live.includes(k)) fail(`${rel}/enforcement/index.md`, `"${k}" is not a live rule of ${p.name}`);
      for (const k of [...bySection.mechanical, ...bySection.review]) {
        if (!fs.existsSync(path.join(p.dir, 'enforcement', k, 'README.md'))) fail(`${rel}/enforcement/${k}`, 'README.md is missing (what it checks, and why)');
      }
      // The stack pages of each rule: written or an honest stub; a written one asks its README for the stack-free sections.
      for (const k of live) {
        const folder = path.join(p.dir, 'enforcement', k);
        if (!fs.existsSync(folder)) continue;
        let written = false;
        for (const file of fs.readdirSync(folder).filter((f) => f.endsWith('.md') && f !== 'README.md').sort()) {
          const { status, problems: pageProblems } = checkStackPage(fs.readFileSync(path.join(folder, file), 'utf8'));
          for (const problem of pageProblems) fail(`${rel}/enforcement/${k}/${file}`, problem);
          if (status === 'written' || status === 'carried-by-readme') written = true;
        }
        if (written) {
          const readme = readText(path.join(folder, 'README.md')) ?? '';
          const headings = [...readme.matchAll(/^##\s+(.*?)\s*$/gm)].map((m) => m[1]);
          for (const section of PROVEN_README_SECTIONS) {
            if (!headings.includes(section)) fail(`${rel}/enforcement/${k}/README.md`, `a rule with a written (or carried) stack page has "## ${section}" in its README`);
          }
        }
      }
      const enfDir = path.join(p.dir, 'enforcement');
      for (const entry of fs.readdirSync(enfDir, { withFileTypes: true })) {
        if (entry.isDirectory() && !live.includes(entry.name)) fail(`${rel}/enforcement/${entry.name}`, 'folder named for no live rule key');
      }
    }

    // 3. Changes: versions, change files, snapshots, root equals the newest snapshot.
    for (const odd of p.otherChangeDirs) fail(`${rel}/changes/${odd}`, 'a changes folder is a semantic version or "next"');
    for (const folder of [...p.versions, ...(p.hasNext ? ['next'] : [])]) {
      const change = readChange(p.dir, folder);
      const where = `${rel}/changes/${folder}`;
      if (!change) {
        fail(where, 'change.md is missing');
        continue;
      }
      if (!change.hasFrontmatter || !change.data.description || typeof change.data.description !== 'string') fail(`${where}/change.md`, 'frontmatter needs a one-line `description`');
      else if (/\n/.test(change.data.description)) fail(`${where}/change.md`, '`description` is one line');
      for (const s of CHANGE_SECTIONS) if (!change.headings.includes(s)) fail(`${where}/change.md`, `missing section "## ${s}"`);
      if (change.data.bump !== undefined && !LEVELS.includes(change.data.bump)) fail(`${where}/change.md`, '`bump` is patch, minor or major');
      // `touches:` lists rules whose meaning the change moved without moving their text; each must be a rule (or a retired rule) of this principle.
      if (change.data.touches !== undefined) {
        const known = new Set([...p.rules, ...p.retired].map((r) => r.key));
        const touched = [change.data.touches].flat();
        if (touched.length === 0) fail(`${where}/change.md`, '`touches:` lists rule keys (or leave it out)');
        for (const key of touched) if (!known.has(key)) fail(`${where}/change.md`, `\`touches:\` names "${key}", which is not a rule of ${p.name}`);
      }
      if (folder !== 'next') {
        const snap = path.join(p.dir, 'changes', folder, 'snapshot');
        if (!fs.existsSync(path.join(snap, 'README.md'))) fail(where, 'snapshot/ is missing (a full copy of the principle at this version)');
        if (fs.existsSync(path.join(snap, 'changes'))) fail(where, 'a snapshot does not contain changes/');
      }
    }
    // A key that was in the newest released rules is still there, live or retired; a retired key is never revived.
    if (p.versions.length > 0 && p.rulesText !== null) {
      const before = readText(path.join(p.dir, 'changes', p.version, 'snapshot', 'rules.md'));
      if (before !== null) {
        const old = parseRules(splitFrontmatter(before).body);
        const liveNow = new Set(p.rules.map((r) => r.key));
        const retiredNow = new Set(p.retired.map((r) => r.key));
        for (const r of [...old.rules, ...old.retired]) {
          if (!liveNow.has(r.key) && !retiredNow.has(r.key)) fail(`${rel}/rules.md`, `key "${r.key}" was released and is gone: a removed rule moves to "## Retired", its key is never dropped or reused`);
        }
        for (const r of old.retired) if (liveNow.has(r.key)) fail(`${rel}/rules.md`, `key "${r.key}" was retired and is live again: a key is never reused`);
      }
    }
    if (p.versions.length === 0 && !p.hasNext) fail(rel, 'no version and no changes/next: a new principle carries changes/next/change.md and is released as 1.0.0');
    if (p.versions.length > 0 && !p.hasNext) {
      const snap = path.join(p.dir, 'changes', p.version, 'snapshot');
      if (fs.existsSync(snap)) for (const problem of sameFiles(p.dir, snap, ['changes'], [])) fail(rel, `the root differs from the newest snapshot (${p.version}): ${problem}`);
    }
    if (changed && changed.includes(p.name) && !p.hasNext) {
      fail(rel, 'this change touches the principle but carries no changes/next/change.md (what changed, why, how to migrate, how to enforce)');
    }
  }

  // 4. The prose never uses keys: only rules.md, enforcement, changes, coverage and the CLI do.
  const prefixes = names.map((n) => n.replace(/[-]/g, '\\-')).join('|');
  const keyInProse = new RegExp(`(?<![\\w./-])(${prefixes})\\.([a-z0-9]+(?:-[a-z0-9]+)*)(?![\\w-])(?!\\.(md|json|ya?ml|m?js|ts|php|rs)\\b)`, 'g');
  for (const p of principles) {
    for (const f of walk(p.dir, ['changes', 'enforcement']).filter((x) => x.endsWith('.md') && x !== 'rules.md')) {
      const text = fs.readFileSync(path.join(p.dir, f), 'utf8');
      for (const m of text.matchAll(keyInProse)) {
        if (/\.(md|json|ya?ml|m?js|ts|php|rs|py)$/.test(m[0])) continue;
        fail(`${path.relative(packageRoot, p.dir)}/${f}`, `"${m[0]}" looks like a rule key; the prose never uses keys`);
      }
    }
  }
  // The plugin and the package carry one version.
  const pkgFile = path.join(packageRoot, 'package.json');
  const pluginFile = path.join(packageRoot, '.claude-plugin', 'plugin.json');
  if (fs.existsSync(pkgFile) && fs.existsSync(pluginFile)) {
    const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
    const plugin = JSON.parse(fs.readFileSync(pluginFile, 'utf8'));
    if (!isVersion(pkg.version.split('-')[0])) fail('package.json', `version "${pkg.version}" is not semantic`);
    if (pkg.version !== plugin.version) fail('.claude-plugin/plugin.json', `plugin version ${plugin.version} must equal the package version ${pkg.version}`);
  }
  return errors;
}

export { maxLevel };
