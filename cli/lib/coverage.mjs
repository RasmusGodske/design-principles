// The coverage format: how a repository says, rule by rule, how it complies. Like an audit form.
//
//   design-principle-coverage/
//     sources.json                       names the checks, review lenses and Claude rules the files may point at, and the
//                                        families the repository adopts ("families": ["code", "ux"]; shared is always adopted)
//     <principle>/<rule-key>.md          one file per rule, named by its key
//
// A file's frontmatter:  status: checked | review | not yet | not applicable
//                        check: <name>        (status checked)
//                        lens: <name> or claude_rule: <name>   (status review)
//                        legacy: <name of the sources.json entry whose baseline lists the old breaches>   (optional, with checked or review)
//                        version: <principle version it was last looked at against>
// and its body says how the repository complies, or why it does not yet.
import fs from 'node:fs';
import path from 'node:path';
import { splitFrontmatter } from './frontmatter.mjs';
import { ALWAYS_ADOPTED, DEFAULT_FAMILIES, FAMILIES, KEY_PATTERN, loadAll, readText, ruleTexts, snapshotRules, touchedSince } from './model.mjs';
import { compare, isVersion } from './semver.mjs';

export const STATUSES = ['checked', 'review', 'not-yet', 'not-applicable'];
// The spelling with a space was the tool's first; it is still read, with a warning, so repositories that wrote it keep passing.
const SPACED = { 'not yet': 'not-yet', 'not applicable': 'not-applicable' };
export const COVERAGE_DIR = 'design-principle-coverage';

/**
 * The families a repository adopts, from `families` in its coverage folder's sources.json: a list of family names, to
 * which shared is always added. A repository that says nothing adopts code, ux and shared. Returns { families, problems }.
 */
export function adoptedFamilies(repoRoot, dir = COVERAGE_DIR) {
  const text = readText(path.join(repoRoot, dir, 'sources.json'));
  let declared;
  try {
    declared = text === null ? undefined : JSON.parse(text).families;
  } catch {
    declared = undefined; // not valid JSON: reported by the coverage check
  }
  if (declared === undefined) return { families: [...DEFAULT_FAMILIES], problems: [] };
  const problems = [];
  const list = Array.isArray(declared) && declared.every((f) => typeof f === 'string') ? declared : null;
  if (list === null) return { families: [...DEFAULT_FAMILIES], problems: [`\`families\` is a list of family names (${FAMILIES.join(', ')}), like ["code", "shared"]`] };
  for (const f of list) if (!FAMILIES.includes(f)) problems.push(`\`families\` names "${f}", which is not a family (${FAMILIES.join(', ')})`);
  return { families: [...new Set([...list.filter((f) => FAMILIES.includes(f)), ALWAYS_ADOPTED])], problems };
}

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
export function initCoverage(packageRoot, repoRoot, { dir = COVERAGE_DIR, flat = false, families: asked = null } = {}) {
  const base = path.join(repoRoot, dir);
  const created = [];
  let kept = 0;
  fs.mkdirSync(base, { recursive: true });
  const sources = path.join(base, 'sources.json');
  if (!fs.existsSync(sources)) {
    const families = asked ?? DEFAULT_FAMILIES;
    fs.writeFileSync(sources, `${JSON.stringify({ families, checks: {}, lenses: {}, claude_rules: {} }, null, 2)}\n`);
    created.push(path.join(dir, 'sources.json'));
  }
  // The families come from sources.json (an existing one wins over the flag: init never changes a file that exists).
  for (const p of loadAll(packageRoot, { families: adoptedFamilies(repoRoot, dir).families })) {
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
 * What a `sources.json` entry says. An entry is a small keyed object:
 *   { "files": { "<what the file is>": "<path>", ... }, "baseline": "<path>", "note": "<prose>" }
 * `files` says where the check or lens lives (several files, each under a key of its own: no lists); `baseline` is the
 * file listing the known old breaches, which a coverage file's `legacy:` names the entry for; `note` is free text for people.
 * The earlier forms (a path, a list of paths, `{ "path": ..., "note": ... }`) are still read, and reported as old.
 * Returns { files: [paths], baseline, note, old } or null for an entry of another shape.
 */
export function sourceInfo(entry) {
  const filled = (list) => list.length > 0 && list.every((p) => typeof p === 'string' && p !== '');
  if (typeof entry === 'string' || Array.isArray(entry)) {
    const files = [entry].flat();
    return filled(files) ? { files, baseline: null, note: null, old: true } : null;
  }
  if (!entry || typeof entry !== 'object') return null;
  const note = typeof entry.note === 'string' ? entry.note : null;
  const baseline = typeof entry.baseline === 'string' && entry.baseline !== '' ? entry.baseline : null;
  if ('path' in entry) {
    const files = [entry.path].flat();
    return filled(files) ? { files, baseline, note, old: true } : null;
  }
  if (!entry.files || typeof entry.files !== 'object' || Array.isArray(entry.files)) return null;
  const files = Object.values(entry.files);
  return filled(files) ? { files, baseline, note, old: false } : null;
}

/** Whether a baseline file lists no breach: nothing in it, an empty JSON list or object, or only comments and blank lines. */
export function baselineIsEmpty(text) {
  const t = text.trim();
  if (t === '') return true;
  try {
    const empty = (v) => (Array.isArray(v) ? v.every(empty) : v && typeof v === 'object' ? Object.values(v).every(empty) : v === null || v === '');
    return empty(JSON.parse(t));
  } catch {
    return t.split(/\r?\n/).every((line) => /^\s*(#.*|\/\/.*)?$/.test(line));
  }
}

/**
 * Check a repository's coverage against the installed principles.
 * Returns { errors, warnings, outdated, summary } where `outdated` is the upgrade to-do list.
 */
export function checkCoverage(packageRoot, repoRoot, { dir = COVERAGE_DIR } = {}) {
  const errors = [];
  const warnings = [];
  const spaced = [];
  const oldForm = new Set();
  const outdated = [];
  const unchanged = [];
  const base = path.join(repoRoot, dir);
  const fail = (where, message) => errors.push(`${path.join(dir, where)}: ${message}`);
  if (!fs.existsSync(base)) return { errors: [`${dir}/ does not exist: a repository keeps one folder per principle with one file per rule`], warnings, outdated, unchanged, summary: {} };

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

  const adopted = adoptedFamilies(repoRoot, dir);
  for (const problem of adopted.problems) fail('sources.json', problem);
  const everything = loadAll(packageRoot);
  const principles = loadAll(packageRoot, { families: adopted.families });
  // Principles of a family the repository does not adopt: known, so their files are not "unknown", but not asked for.
  const notAdopted = new Map(everything.filter((p) => !principles.includes(p) && !principles.some((q) => q.name === p.name)).flatMap((p) => [...p.rules, ...p.retired].map((r) => [r.key, p])));
  const skipped = new Set();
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
      if (!everything.some((p) => p.name === e.name)) fail(e.name, 'not a principle of the installed version');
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
      if (!principle && notAdopted.has(key)) {
        skipped.add(`${notAdopted.get(key).name}/`);
        continue;
      }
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
      else if (principle.version && compare(data.version, principle.version) < 0) {
        // Only a rule whose text changed, a new one, or one a change file names in `touches:` asks for a look; the rest may be moved forward.
        const entry = { key, principle: principle.name, looked: data.version, installed: principle.version, what: ruleSince(principle, key, data.version), file: path.join(base, where) };
        (entry.what === 'same' ? unchanged : outdated).push(entry);
      }
      // A field names one source or several (`check: a` or `check: [a, b]`); each must be in sources.json with files that exist.
      const named = (field, table, label) => {
        const names = [data[field]].flat().filter(Boolean);
        for (const written of names) {
          // A lens may name one point of its checklist: `structure#3` or `structure#DM17`. The point must be a numbered or labelled item of the lens file.
          const [name, point, ...rest] = field === 'lens' ? String(written).split('#') : [written, undefined];
          if (rest.length) fail(where, `${label} "${written}": one point only, like \`${name}#${point}\``);
          const info = name in table ? sourceInfo(table[name]) : null;
          if (info?.old) oldForm.add(`${label} ${name}`);
          const entry = info?.files ?? null;
          if (point !== undefined && entry) {
            const text = entry.map((file) => readText(path.join(repoRoot, file)) ?? '').join('\n');
            if (!/^[A-Za-z]*\d+$/.test(point) || !new RegExp(`^\\s*(?:[-*]\\s+)?(?:\\*\\*)?${point}[.)](?:\\*\\*)?\\s`, 'm').test(text)) fail(where, `${label} "${name}" has no point ${point} (a numbered item of ${entry[0]})`);
          }
          if (!(name in table)) fail(where, `${label} "${name}" is not in sources.json`);
          else if (!entry) fail(where, `${label} "${name}" has no files in sources.json (an object with \`files\`: { "<what it is>": "<path>" })`);
          else for (const file of entry) if (!fs.existsSync(path.join(repoRoot, file))) fail(where, `${label} "${name}" points at ${file}, which does not exist`);
        }
        return names.length > 0;
      };
      if (data.legacy !== undefined) {
        // Old code still breaks the rule; `legacy:` names the entry of sources.json whose baseline lists the known breaches.
        const names = [data.check, data.lens, data.claude_rule].flat().filter(Boolean).map((n) => String(n).split('#')[0]);
        const find = (name) => ['checks', 'lenses', 'claude_rules'].map((t) => sources[t]?.[name]).find((e) => e !== undefined);
        const name = typeof data.legacy === 'string' ? data.legacy.trim() : '';
        if (data.status !== 'checked' && data.status !== 'review') fail(where, '`legacy:` goes with `checked` or `review`: a rule not looked at yet has nothing guarding it');
        else if (name === '' || find(name) === undefined) fail(where, `\`legacy:\` names an entry of sources.json (the check or lens whose baseline lists the old breaches), not "${name}"`);
        else {
          const baseline = sourceInfo(find(name))?.baseline ?? null;
          const text = baseline === null ? null : readText(path.join(repoRoot, baseline));
          if (!names.includes(name)) warnings.push(`${path.join(dir, where)}: \`legacy: ${name}\` is not one of the sources this file names (${names.join(', ') || 'none'})`);
          if (baseline === null) fail(where, `\`legacy: ${name}\`: the entry has no \`baseline\` in sources.json (the file listing the old breaches)`);
          else if (text === null) fail(where, `\`legacy: ${name}\`: the baseline ${baseline} does not exist`);
          else if (baselineIsEmpty(text)) warnings.push(`${path.join(dir, where)}: the baseline ${baseline} of "${name}" is empty: remove \`legacy:\``);
          else summary.legacy += 1;
        }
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
  if (skipped.size) warnings.push(`files of principles in a family this repository does not adopt are not checked: ${[...skipped].sort().join(', ')}. Delete them, or add the family to \`families\` in sources.json.`);
  if (oldForm.size) warnings.push(`${oldForm.size} source(s) in sources.json are in the earlier form (a path or a list): write each as { "files": { "<what it is>": "<path>" } }, with a \`baseline\` where old breaches remain: ${[...oldForm].slice(0, 3).join(', ')}${oldForm.size > 3 ? ', ...' : ''}.`);
  if (spaced.length) warnings.push(`${spaced.length} file(s) spell a status with a space ("not yet", "not applicable"); the spelling is "not-yet" and "not-applicable" now, and the spaced one will stop being read: ${spaced.slice(0, 3).join(', ')}${spaced.length > 3 ? ', ...' : ''}. A sed over the files does it.`);
  return { errors, warnings, outdated, unchanged, summary };
}

/** What a rule needs since the version a file last looked at: 'new', 'changed', 'touched' (a change file names it), 'same', or 'unknown' with no snapshot to compare. */
function ruleSince(principle, key, looked) {
  const then = snapshotRules(principle, looked);
  if (!then) return 'unknown';
  const now = ruleTexts(principle.rules);
  if (!then.has(key)) return 'new';
  if (then.get(key) !== now.get(key)) return 'changed';
  return touchedSince(principle, looked).has(key) ? 'touched' : 'same';
}

/**
 * The commands that move forward the version of every coverage file whose rule asks nothing new: its text is the same and
 * no change file names it. Changes nothing, like `planMove`: returns { errors, commands: [one `sed -i` per principle], files: n, left: n }
 * for the caller to print. A file for a rule that changed, is new or is touched is left for a person to look at.
 */
export function planBump(packageRoot, repoRoot, { dir = COVERAGE_DIR } = {}) {
  const { errors, unchanged, outdated } = checkCoverage(packageRoot, repoRoot, { dir });
  const groups = new Map();
  for (const entry of unchanged) {
    const key = `${entry.principle} ${entry.installed}`;
    if (!groups.has(key)) groups.set(key, { version: entry.installed, files: [] });
    groups.get(key).files.push(path.relative(repoRoot, entry.file));
  }
  const quote = (f) => `'${f.replace(/'/g, "'\\''")}'`;
  const commands = [...groups.values()].map((g) => `sed -i 's/^version: .*/version: ${g.version}/' ${g.files.map(quote).join(' ')}`);
  return { errors, commands, files: unchanged.length, left: outdated.length };
}
