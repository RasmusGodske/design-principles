// The coverage format: how a repository says, rule by rule, how it complies. Like an audit form.
//
//   design-principle-coverage/
//     sources.json                       names the checks, review lenses and Claude rules the files may point at
//     <principle>/<rule-key>.md          one file per rule, named by its key
//
// A file's frontmatter:  status: checked | review | not yet | not applicable
//                        check: <name>        (status checked)
//                        lens: <name> or claude_rule: <name>   (status review)
//                        version: <principle version it was last looked at against>
// and its body says how the repository complies, or why it does not yet.
import fs from 'node:fs';
import path from 'node:path';
import { splitFrontmatter } from './frontmatter.mjs';
import { loadAll, readText } from './model.mjs';
import { compare, isVersion } from './semver.mjs';

export const STATUSES = ['checked', 'review', 'not-yet', 'not-applicable'];
// The spelling with a space was the tool's first; it is still read, with a warning, so repositories that wrote it keep passing.
const SPACED = { 'not yet': 'not-yet', 'not applicable': 'not-applicable' };
export const COVERAGE_DIR = 'design-principle-coverage';
export const PLACEHOLDER = 'Not looked at yet. Replace this with why it is not yet, and what would close it.';

/**
 * Write a coverage file for every rule of the installed version that has none, as `not-yet` with the placeholder
 * reason, and an empty sources.json if there is none. Never overwrites a file. Returns { created, kept }.
 */
export function initCoverage(packageRoot, repoRoot, { dir = COVERAGE_DIR } = {}) {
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
      const file = path.join(base, p.name, `${r.key}.md`);
      if (fs.existsSync(file)) {
        kept += 1;
        continue;
      }
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, `---\nstatus: not-yet\nversion: ${p.version ?? '1.0.0'}\n---\n\n${PLACEHOLDER}\n`, { flag: 'wx' });
      created.push(path.join(dir, p.name, `${r.key}.md`));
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
  const summary = { checked: 0, review: 0, 'not-yet': 0, 'not-applicable': 0 };
  const seen = new Set();

  const folders = fs.readdirSync(base, { withFileTypes: true }).filter((e) => e.isDirectory());
  for (const folder of folders) {
    if (!principles.some((p) => p.name === folder.name)) fail(folder.name, 'not a principle of the installed version');
    for (const file of fs.readdirSync(path.join(base, folder.name))) {
      const where = `${folder.name}/${file}`;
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
      if (principle.name !== folder.name) fail(where, `belongs in ${principle.name}/`);
      seen.add(key);
      const { data, body, hasFrontmatter } = splitFrontmatter(fs.readFileSync(path.join(base, where), 'utf8'));
      if (!hasFrontmatter) {
        fail(where, 'frontmatter is missing (status, what covers it, version)');
        continue;
      }
      if (data.status in SPACED) {
        warnings.push(`${path.join(dir, where)}: status "${data.status}" is spelled "${SPACED[data.status]}" now; the spaced spelling will stop being read`);
        data.status = SPACED[data.status];
      }
      if (!STATUSES.includes(data.status)) fail(where, `status is one of: ${STATUSES.join(', ')} (got "${data.status ?? ''}")`);
      else summary[data.status] += 1;
      if (!data.version || !isVersion(data.version)) fail(where, '`version` is the principle version this was last looked at against, like 1.0.0');
      else if (compare(data.version, principle.version ?? '0.0.0') > 0) fail(where, `version ${data.version} is newer than the installed ${principle.name} ${principle.version}`);
      else if (principle.version && compare(data.version, principle.version) < 0) outdated.push({ key, looked: data.version, installed: principle.version });
      // A field names one source or several (`check: a` or `check: [a, b]`); each must be in sources.json with files that exist.
      const named = (field, table, label) => {
        const names = [data[field]].flat().filter(Boolean);
        for (const name of names) {
          const entry = name in table ? sourcePaths(table[name]) : null;
          if (!(name in table)) fail(where, `${label} "${name}" is not in sources.json`);
          else if (!entry) fail(where, `${label} "${name}" has no path in sources.json (a path, a list of paths, or { "path": ..., "note": ... })`);
          else for (const file of entry) if (!fs.existsSync(path.join(repoRoot, file))) fail(where, `${label} "${name}" points at ${file}, which does not exist`);
        }
        return names.length > 0;
      };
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
  return { errors, warnings, outdated, summary };
}
