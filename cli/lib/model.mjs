import fs from 'node:fs';
import path from 'node:path';
import { splitFrontmatter } from './frontmatter.mjs';
import { compare, isVersion } from './semver.mjs';

export const KEY_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const ENFORCEMENT_SECTIONS = {
  mechanical: 'Easy to check mechanically',
  review: 'Needs review',
  skip: 'Not worth enforcing',
};

/** The families the principles come in, one folder each under principles/. A project adopts the ones that apply; shared always. */
export const FAMILIES = ['code', 'operations', 'ux', 'shared'];
/** What a repository that says nothing about families adopts: what applied before families existed (operations came later, and is adopted by naming it). */
export const DEFAULT_FAMILIES = ['code', 'ux', 'shared'];
export const ALWAYS_ADOPTED = 'shared';

/** Directory holding the principles, given the root of a checkout or of the installed package. */
export function principlesDir(packageRoot) {
  return path.join(packageRoot, 'principles');
}

/** Every principle with its family, from principles/<family>/<name>/README.md, sorted by name. */
export function locatePrinciples(packageRoot) {
  const out = [];
  for (const family of FAMILIES) {
    const dir = path.join(principlesDir(packageRoot), family);
    if (!fs.existsSync(dir)) continue;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && fs.existsSync(path.join(dir, e.name, 'README.md'))) out.push({ family, name: e.name });
    }
  }
  // A package from before the families keeps its principles directly under principles/: read them, with no family.
  const root = principlesDir(packageRoot);
  if (fs.existsSync(root)) {
    for (const e of fs.readdirSync(root, { withFileTypes: true })) {
      if (e.isDirectory() && !FAMILIES.includes(e.name) && fs.existsSync(path.join(root, e.name, 'README.md'))) out.push({ family: null, name: e.name });
    }
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

export function listPrinciples(packageRoot) {
  return locatePrinciples(packageRoot).map((p) => p.name);
}

export function readText(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
}

/**
 * The rules of a principle: `- \`key\`: statement` lines under "## Rules" and "## Retired".
 * A rule may be followed by an indented `Applies when: <condition>` line, kept as `appliesWhen`.
 */
export function parseRules(text) {
  const rules = [];
  const retired = [];
  const problems = [];
  let section = null;
  for (const line of text.split(/\r?\n/)) {
    const heading = /^##\s+(.*?)\s*$/.exec(line);
    if (heading) {
      section = heading[1].toLowerCase() === 'rules' ? rules : heading[1].toLowerCase() === 'retired' ? retired : null;
      continue;
    }
    const applies = /^\s+Applies when:\s*(\S.*)$/.exec(line);
    if (applies && section && section.length) {
      section[section.length - 1].appliesWhen = applies[1].trim();
      continue;
    }
    if (!section || !/^\s*-\s/.test(line)) continue;
    const item = /^-\s+`([^`]+)`:\s+(\S.*)$/.exec(line);
    if (!item) {
      problems.push(`not a rule line (expected "- \`key\`: statement"): ${line.trim()}`);
      continue;
    }
    section.push({ key: item[1], statement: item[2].trim() });
  }
  return { rules, retired, problems };
}

/** The numbered version folders under changes/, oldest first; `next` is reported apart. */
export function listVersions(principleDir) {
  const dir = path.join(principleDir, 'changes');
  if (!fs.existsSync(dir)) return { versions: [], hasNext: false, other: [] };
  const names = fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  return {
    versions: names.filter(isVersion).sort(compare),
    hasNext: names.includes('next'),
    other: names.filter((n) => n !== 'next' && !isVersion(n)),
  };
}

/** The rules of a principle as of a released version (its snapshot), as a Map key -> text; null when there is no snapshot. */
export function snapshotRules(principle, version) {
  const text = readText(path.join(principle.dir, 'changes', version, 'snapshot', 'rules.md'));
  if (text === null) return null;
  return ruleTexts(parseRules(splitFrontmatter(text).body).rules);
}

/** A Map key -> the words that matter for review: the statement and its "Applies when" line. */
export function ruleTexts(rules) {
  return new Map(rules.map((r) => [r.key, `${r.statement}${r.appliesWhen ? `\nApplies when: ${r.appliesWhen}` : ''}`]));
}

/** What changed between two sets of rule texts: keys added, keys whose text differs, keys gone. */
export function ruleDiff(before, after) {
  const added = [...after.keys()].filter((k) => !before.has(k));
  const changed = [...after.keys()].filter((k) => before.has(k) && before.get(k) !== after.get(k));
  const gone = [...before.keys()].filter((k) => !after.has(k));
  return { added, changed, gone };
}

/**
 * The keys that change files name in `touches:` for the versions after `looked` (up to the installed one): rules whose
 * meaning a change moved without moving their text, such as one whose guide was rewritten. Returns a Set.
 */
export function touchedSince(principle, looked) {
  const keys = new Set();
  for (const v of principle.versions) {
    if (compare(v, looked) <= 0) continue;
    const text = readText(path.join(principle.dir, 'changes', v, 'change.md'));
    if (text === null) continue;
    for (const key of [splitFrontmatter(text).data.touches ?? []].flat()) keys.add(key);
  }
  return keys;
}

export function loadPrinciple(packageRoot, name) {
  const family = locatePrinciples(packageRoot).find((p) => p.name === name)?.family ?? null;
  const dir = path.join(principlesDir(packageRoot), family ?? '', name);
  const { versions, hasNext, other } = listVersions(dir);
  const rulesText = readText(path.join(dir, 'rules.md'));
  const parsed = rulesText === null ? null : parseRules(splitFrontmatter(rulesText).body);
  return {
    name,
    family,
    dir,
    version: versions.at(-1) ?? null,
    versions,
    hasNext,
    otherChangeDirs: other,
    rulesText,
    rules: parsed?.rules ?? [],
    retired: parsed?.retired ?? [],
    ruleProblems: parsed?.problems ?? [],
  };
}

/** The principles; with `families` only those of the named families (an adopting repository's own, plus shared). */
export function loadAll(packageRoot, { families = null } = {}) {
  return locatePrinciples(packageRoot)
    .filter((p) => families === null || p.family === null || families.includes(p.family))
    .map((p) => loadPrinciple(packageRoot, p.name));
}

/** The enforcement index: which of the three sections each key is listed under. */
export function parseEnforcementIndex(text) {
  const bySection = { mechanical: [], review: [], skip: [] };
  const problems = [];
  let current = null;
  for (const line of text.split(/\r?\n/)) {
    const heading = /^##\s+(.*?)\s*$/.exec(line);
    if (heading) {
      current = Object.entries(ENFORCEMENT_SECTIONS).find(([, title]) => title.toLowerCase() === heading[1].toLowerCase())?.[0] ?? null;
      continue;
    }
    const item = /^\s*-\s+`([^`]+)`/.exec(line);
    if (item && current) bySection[current].push(item[1]);
    else if (/^\s*-\s/.test(line) && current) problems.push(`not an index line (expected "- \`key\` ..."): ${line.trim()}`);
  }
  return { bySection, problems };
}

/** All files under a directory, relative, sorted; `skip` names top-level entries to leave out. */
export function walk(dir, skip = []) {
  const out = [];
  const visit = (current, rel) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (rel === '' && skip.includes(entry.name)) continue;
      const relative = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) visit(path.join(current, entry.name), relative);
      else out.push(relative);
    }
  };
  if (fs.existsSync(dir)) visit(dir, '');
  return out.sort();
}
