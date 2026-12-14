// The coverage format: how a repository says, rule by rule, how it complies. Like an audit form.
//
//   design-principle-coverage/
//     sources.json                       names the checks, review lenses and Claude rules the files may point at
//     <principle>/<rule-key>.md          one file per rule, named by its key
//
// A file's frontmatter:  status: checked | review | not yet | not applicable
//                        check: <name>        (status checked)
//                        lens: <name> or claude_rule: <name>   (status review)
//                        legacy: <where the baseline of old breaches is>   (optional, with checked or review: old code still breaks the rule)
//                        version: <principle version it was last looked at against>
// and its body says how the repository complies, or why it does not yet.
import fs from 'node:fs';
import path from 'node:path';
import { splitFrontmatter } from './frontmatter.mjs';
import { KEY_PATTERN, loadAll, readText, ruleTexts, snapshotRules } from './model.mjs';
import { compare, isVersion } from './semver.mjs';

export const STATUSES = ['checked', 'review', 'not-yet', 'not-applicable'];
// The spelling with a space was the tool's first; it is still read, with a warning, so repositories that wrote it keep passing.
const SPACED = { 'not yet': 'not-yet', 'not applicable': 'not-applicable' };
export const COVERAGE_DIR = 'design-principle-coverage';

/**
 * The file of a rule: in its principle's folder, or flat in the coverage folder (a repository whose own tools take a
 * folder named like a principle for something else keeps the files flat). Returns null when there is none.
 */
export function coverageFile(base, principle, key) {
  for (const file of [path.join(base, principle, `${key}.md`), path.join(base, `${key}.md`)]) if (fs.existsSync(file)) return file;
  return null;
}
/**
 * The moves that take every coverage file to the other layout: into its principle's folder (`flat: false`) or flat into the
 * coverage folder. Changes nothing: returns { moves: [{from, to}], rmdirs, kept, problems } for the caller to print.
 */
export function planMove(packageRoot, repoRoot, { dir = COVERAGE_DIR, flat = false } = {}) {
  const base = path.join(repoRoot, dir);
  const moves = [];
  const problems = [];
  let kept = 0;
  const owner = new Map(loadAll(packageRoot).flatMap((p) => [...p.rules, ...p.retired].map((r) => [r.key, p.name])));
  const rel = (f) => path.relative(repoRoot, f);
  const files = [];
  const folders = [];
  for (const entry of fs.existsSync(base) ? fs.readdirSync(base, { withFileTypes: true }) : []) {
    if (entry.isDirectory()) {
      folders.push(path.join(base, entry.name));
      for (const f of fs.readdirSync(path.join(base, entry.name)).filter((n) => n.endsWith('.md'))) files.push(path.join(base, entry.name, f));
    } else if (entry.name.endsWith('.md') && KEY_PATTERN.test(entry.name.slice(0, -3))) files.push(path.join(base, entry.name));
  }
  const targets = new Set();
  for (const file of files) {
    const key = path.basename(file, '.md');
    const principle = owner.get(key);
    if (!principle) { problems.push(`${rel(file)}: "${key}" is not a rule of the installed version, left where it is`); continue; }
    const target = flat ? path.join(base, `${key}.md`) : path.join(base, principle, `${key}.md`);
    if (target === file) { kept += 1; continue; }
    if (fs.existsSync(target) || targets.has(target)) { problems.push(`${rel(file)}: ${rel(target)} exists already, not moved`); continue; }
    targets.add(target);
    moves.push({ from: rel(file), to: rel(target) });
  }
  // A folder is empty afterwards when everything in it moves out (a flat move empties them; a move into folders empties none).
  const leaving = new Set(moves.map((m) => path.join(repoRoot, m.from)));
  const rmdirs = folders.filter((f) => fs.readdirSync(f).every((n) => leaving.has(path.join(f, n)))).map(rel);
  return { moves, rmdirs, kept, problems };
}

export const PLACEHOLDER = 'Not looked at yet. Replace this with why it is not yet, and what would close it.';

/**
 * Write a coverage file for every rule of the installed version that has none, as `not-yet` with the placeholder
 * reason, and an empty sources.json if there is none. Never overwrites a file. Returns { created, kept }.
 */
export function initCoverage(packageRoot, repoRoot, { dir = COVERAGE_DIR, flat = false } = {}) {
  const base = path.join(repoRoot, dir);
  const created = [];
  let kept = 0;
  fs.mkdirSync(base, { recursive: true });
  const sources = path.join(base, 'sources.json');
  if (!fs.existsSync(sources)) {
    fs.writeFileSync(sources, `${JSON.stringify({ checks: {}, lenses: {}, claude_rules: {} }, null, 2)}\n`);
    created.push(path.join(dir, 'sources.json'));
  }
  for (const p of loadAll(packageRoot)) {
    for (const r of p.rules) {
      if (coverageFile(base, p.name, r.key)) {
        kept += 1;
        continue;
      }
      const file = flat ? path.join(base, `${r.key}.md`) : path.join(base, p.name, `${r.key}.md`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, `---\nstatus: not-yet\nversion: ${p.version ?? '1.0.0'}\n---\n\n${PLACEHOLDER}\n`, { flag: 'wx' });
      created.push(path.relative(repoRoot, file));
    }
  }
  return { created, kept };
}

/**
 * The files a `sources.json` entry points at. An entry is a path, a list of paths, or `{ "path": <path or list>, "note": "..." }`
 * (the note says what the source covers when it is one case in a mixed file or one step over several; it is for people).
 * Returns null for an entry of another shape.
 */
export function sourcePaths(entry) {
  const value = entry && typeof entry === 'object' && !Array.isArray(entry) ? entry.path : entry;
  const list = [value].flat();
  return list.length > 0 && list.every((p) => typeof p === 'string' && p !== '') ? list : null;
}

/**
 * Check a repository's coverage against the installed principles.
 * Returns { errors, warnings, outdated, summary } where `outdated` is the upgrade to-do list.
 */
export function checkCoverage(packageRoot, repoRoot, { dir = COVERAGE_DIR } = {}) {
  const errors = [];
  const warnings = [];
  const spaced = [];
  const outdated = [];
  const base = path.join(repoRoot, dir);
  const fail = (where, message) => errors.push(`${path.join(dir, where)}: ${message}`);
  if (!fs.existsSync(base)) return { errors: [`${dir}/ does not exist: a repository keeps one folder per principle with one file per rule`], warnings, outdated, summary: {} };

  let sources = { checks: {}, lenses: {}, claude_rules: {} };
  const sourcesText = readText(path.join(base, 'sources.json'));
  if (sourcesText === null) fail('sources.json', 'missing: it names the checks, review lenses and Claude rules the files point at ({"checks": {}, "lenses": {}, "claude_rules": {}})');
  else {
    try {
      sources = { checks: {}, lenses: {}, claude_rules: {}, ...JSON.parse(sourcesText) };
    } catch (error) {
      fail('sources.json', `not valid JSON: ${error.message}`);
    }
  }

  const principles = loadAll(packageRoot);
  const liveKeys = new Map(); // key -> principle
  const retiredKeys = new Set();
  for (const p of principles) {
    for (const r of p.rules) liveKeys.set(r.key, p);
    for (const r of p.retired) retiredKeys.add(r.key);
  }
  const summary = { checked: 0, review: 0, 'not-yet': 0, 'not-applicable': 0, legacy: 0 };
  const seen = new Set();

  // Files sit in their principle's folder, or flat in the coverage folder.
  const entries = [];
  for (const e of fs.readdirSync(base, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!principles.some((p) => p.name === e.name)) fail(e.name, 'not a principle of the installed version');
      for (const file of fs.readdirSync(path.join(base, e.name))) entries.push({ folder: e.name, file, where: `${e.name}/${file}` });
    } else if (e.name.endsWith('.md') && KEY_PATTERN.test(e.name.slice(0, -3))) entries.push({ folder: null, file: e.name, where: e.name });
  }
  for (const { folder, file, where } of entries) {
    {
      if (!file.endsWith('.md')) {
        fail(where, 'only markdown files, one per rule key');
        continue;
      }
      const key = file.slice(0, -3);
      if (retiredKeys.has(key)) {
        fail(where, `"${key}" is a retired rule: delete this file`);
        continue;
      }
      const principle = liveKeys.get(key);
      if (!principle) {
        fail(where, `"${key}" is not a rule of the installed version`);
        continue;
      }
      if (folder !== null && principle.name !== folder) fail(where, `belongs in ${principle.name}/`);
      if (seen.has(key)) fail(where, `a second file for "${key}": a rule has one file, in its principle's folder or flat, not both`);
      seen.add(key);
      const { data, body, hasFrontmatter } = splitFrontmatter(fs.readFileSync(path.join(base, where), 'utf8'));
      if (!hasFrontmatter) {
        fail(where, 'frontmatter is missing (status, what covers it, version)');
        continue;
      }
      if (data.status in SPACED) {
        spaced.push(path.join(dir, where));
        data.status = SPACED[data.status];
      }
      if (!STATUSES.includes(data.status)) fail(where, `status is one of: ${STATUSES.join(', ')} (got "${data.status ?? ''}")`);
      else summary[data.status] += 1;
      if (!data.version || !isVersion(data.version)) fail(where, '`version` is the principle version this was last looked at against, like 1.0.0');
      else if (compare(data.version, principle.version ?? '0.0.0') > 0) fail(where, `version ${data.version} is newer than the installed ${principle.name} ${principle.version}`);
      else if (principle.version && compare(data.version, principle.version) < 0) outdated.push({ key, principle: principle.name, looked: data.version, installed: principle.version, what: ruleSince(principle, key, data.version) });
      // A field names one source or several (`check: a` or `check: [a, b]`); each must be in sources.json with files that exist.
      const named = (field, table, label) => {
        const names = [data[field]].flat().filter(Boolean);
        for (const written of names) {
          // A lens may name one point of its checklist: `structure#3` or `structure#DM17`. The point must be a numbered or labelled item of the lens file.
          const [name, point, ...rest] = field === 'lens' ? String(written).split('#') : [written, undefined];
          if (rest.length) fail(where, `${label} "${written}": one point only, like \`${name}#${point}\``);
          const entry = name in table ? sourcePaths(table[name]) : null;
          if (point !== undefined && entry) {
            const text = entry.map((file) => readText(path.join(repoRoot, file)) ?? '').join('\n');
            if (!/^[A-Za-z]*\d+$/.test(point) || !new RegExp(`^\\s*(?:[-*]\\s+)?(?:\\*\\*)?${point}[.)](?:\\*\\*)?\\s`, 'm').test(text)) fail(where, `${label} "${name}" has no point ${point} (a numbered item of ${entry[0]})`);
          }
          if (!(name in table)) fail(where, `${label} "${name}" is not in sources.json`);
          else if (!entry) fail(where, `${label} "${name}" has no path in sources.json (a path, a list of paths, or { "path": ..., "note": ... })`);
          else for (const file of entry) if (!fs.existsSync(path.join(repoRoot, file))) fail(where, `${label} "${name}" points at ${file}, which does not exist`);
        }
        return names.length > 0;
      };
      if (data.legacy !== undefined) {
        // Old code still breaks the rule, and says where the baseline of the known breaches is.
        if (typeof data.legacy !== 'string' || data.legacy.trim().length < 3) fail(where, '`legacy:` says where the old breaches are listed, like `baseline in module-boundaries`');
        else if (data.status !== 'checked' && data.status !== 'review') fail(where, '`legacy:` goes with `checked` or `review`: a rule not looked at yet has nothing guarding it');
        else summary.legacy += 1;
      }
      if (data.status === 'checked') {
        if (!named('check', sources.checks, 'check')) fail(where, '`check:` names the check that covers it');
      } else if (data.status === 'review') {
        const hasLens = named('lens', sources.lenses, 'review lens');
        const hasRule = named('claude_rule', sources.claude_rules, 'Claude rule');
        if (!hasLens && !hasRule) fail(where, '`lens:` or `claude_rule:` names what reviews it');
      } else if (data.status === 'not-yet' || data.status === 'not-applicable') {
        if (body.trim().length < 20) fail(where, `"${data.status}" must say why in the body`);
      }
      if (body.trim() === PLACEHOLDER) warnings.push(`${path.join(dir, where)}: the reason is still the placeholder from \`coverage init\``);
      if (data.status && body.trim() === '') fail(where, 'the body says how the repository complies, or why it does not yet');
    }
  }
  for (const [key, principle] of liveKeys) {
    if (!seen.has(key)) fail(`${principle.name}/${key}.md`, 'missing: every rule of the installed version has a file');
  }
  if (spaced.length) warnings.push(`${spaced.length} file(s) spell a status with a space ("not yet", "not applicable"); the spelling is "not-yet" and "not-applicable" now, and the spaced one will stop being read: ${spaced.slice(0, 3).join(', ')}${spaced.length > 3 ? ', ...' : ''}. A sed over the files does it.`);
  return { errors, warnings, outdated, summary };
}

/** Whether a rule's text changed since the version a file last looked at: 'new', 'changed' or 'same' ('unknown' with no snapshot). */
function ruleSince(principle, key, looked) {
  const then = snapshotRules(principle, looked);
  if (!then) return 'unknown';
  const now = ruleTexts(principle.rules);
  return !then.has(key) ? 'new' : then.get(key) !== now.get(key) ? 'changed' : 'same';
}
