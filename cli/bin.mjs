#!/usr/bin/env node
// design-principles: read the principles in the installed version, and check how a repository follows them.
// It never writes code or changes a file that exists; `coverage init` only adds missing coverage files.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COVERAGE_DIR, checkCoverage, coverageFile, initCoverage, planMove } from './lib/coverage.mjs';
import { loadAll, loadPrinciple, parseEnforcementIndex, principlesDir, readText, walk } from './lib/model.mjs';
import { splitFrontmatter } from './lib/frontmatter.mjs';
import { findRefs } from './lib/refs.mjs';
import { checkStructure } from './lib/structure.mjs';
import { changesSince, recordedVersions } from './lib/whatsnew.mjs';
import { compare } from './lib/semver.mjs';

const packageRoot = process.env.DESIGN_PRINCIPLES_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return null;
  const value = args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true;
  args.splice(i, value === true ? 1 : 2);
  return value;
};

const HELP = `design-principles ${pkg.version}

  show <key|principle> [--enforcement]   a rule by key (statement, how it is checked) or a principle (its page and rules)
  list [--retired]                       every principle with its version and rule keys
  whatsnew [--major] [--paths] [--latest] [--since <p>=<v>]  the change files newer than what this repository last looked at, majors first; --major shows majors, minors and patches that touch a rule (leaves out the rest); --paths adds each change file's path
                                         (--latest: against the newest published version, fetched with npm)
  coverage [--dir <dir>] [--strict]      check ${COVERAGE_DIR}/ against the installed rules; lists what is out of date
  coverage init [--dir <dir>] [--flat]   write a not-yet file (placeholder reason) for every rule that has none, and an empty
                                         sources.json if there is none; never overwrites a file
  coverage --review                      the rules marked "review", with their lens: what a review agent focuses on
  refs                                   where this repository refers to each rule key; fails on a key that no longer exists
  check                                  the structural checks of the principles themselves (for contributors)

Run it from the root of the repository you are checking.`;

const COVERAGE_HELP = `design-principles coverage: how this repository follows the principles, one file per rule in ${COVERAGE_DIR}/

  coverage [--dir <dir>] [--strict]   check the files against the installed rules; lists what is out of date (--strict: fails on it)
  coverage init [--dir <dir>] [--flat] write a not-yet file with a placeholder reason for every rule that has none, and an empty
                                      sources.json if there is none; never overwrites a file
  coverage move --flat|--folders      print the git mv commands that take the files to the flat layout, or into one folder per principle (changes nothing)
  coverage --all                      also list, rule by rule, those whose text is unchanged since the file was written
  coverage --review                   the rules marked "review", with their lens

Statuses: checked, review, not-yet, not-applicable. The format is in docs/coverage-format.md of the package
(${path.relative(process.cwd(), path.join(packageRoot, 'docs', 'coverage-format.md'))}).`;

const out = (s = '') => console.log(s);
const exit = (code) => process.exit(code);

function findRule(key) {
  for (const p of loadAll(packageRoot)) {
    const live = p.rules.find((r) => r.key === key);
    if (live) return { principle: p, rule: live, retired: false };
    const gone = p.retired.find((r) => r.key === key);
    if (gone) return { principle: p, rule: gone, retired: true };
  }
  return null;
}

function show(target) {
  const withEnforcement = flag('--enforcement');
  const hit = findRule(target);
  if (hit) {
    const { principle: p, rule, retired } = hit;
    out(`${rule.key}${retired ? '  (retired)' : ''}`);
    out(`  ${rule.statement}`);
    if (rule.appliesWhen) out(`  applies when: ${rule.appliesWhen} (otherwise mark it not-applicable)`);
    out(`  principle: ${p.name} ${p.version}`);
    const index = readText(path.join(p.dir, 'enforcement', 'index.md'));
    if (index && !retired) {
      const { bySection } = parseEnforcementIndex(splitFrontmatter(index).body);
      const section = Object.entries(bySection).find(([, keys]) => keys.includes(rule.key))?.[0];
      const words = { mechanical: 'easy to check mechanically', review: 'needs review', skip: 'not worth enforcing' };
      if (section) out(`  enforcement: ${words[section]}`);
      const folder = path.join(p.dir, 'enforcement', rule.key);
      if (fs.existsSync(folder)) {
        const files = fs.readdirSync(folder).sort();
        const mark = (f) => {
          const status = splitFrontmatter(fs.readFileSync(path.join(folder, f), 'utf8')).data.status;
          return `${path.relative(process.cwd(), path.join(folder, f))}${status === 'not-written-yet' ? ' (not written yet: the idea only)' : ''}`;
        };
        out(`  guides: ${files.map(mark).join(', ')}`);
        if (withEnforcement) for (const f of files) out(`\n--- ${f} ---\n${fs.readFileSync(path.join(folder, f), 'utf8')}`);
      }
    }
    return 0;
  }
  const p = loadAll(packageRoot).find((x) => x.name === target);
  if (!p) {
    console.error(`No rule or principle "${target}" in design-principles ${pkg.version}. Try: design-principles list`);
    return 1;
  }
  out(`${p.name} ${p.version ?? 'unreleased'}   ${path.relative(process.cwd(), path.join(p.dir, 'README.md'))}`);
  for (const r of p.rules) out(`  ${r.key}: ${r.statement}${r.appliesWhen ? `  [applies when ${r.appliesWhen}]` : ''}`);
  return 0;
}

function list() {
  const retired = flag('--retired');
  for (const p of loadAll(packageRoot)) {
    out(`${p.name} ${p.version ?? '-'}`);
    for (const r of p.rules) out(`  ${r.key}`);
    if (retired) for (const r of p.retired) out(`  ${r.key}  (retired)`);
  }
  return 0;
}

function latestRoot() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'design-principles-'));
  const tarball = execFileSync('npm', ['pack', `${pkg.name}@latest`, '--pack-destination', dir, '--silent'], { cwd: dir, encoding: 'utf8' }).trim().split('\n').at(-1);
  execFileSync('tar', ['-xzf', path.join(dir, tarball), '-C', dir]);
  return path.join(dir, 'package');
}

function whatsnew() {
  const latest = flag('--latest');
  const sinceArgs = [];
  for (let s = flag('--since'); s; s = flag('--since')) sinceArgs.push(s);
  const since = {};
  for (const s of sinceArgs.filter((x) => typeof x === 'string')) {
    const [p, v] = s.split('=');
    since[p] = v;
  }
  const root = latest ? (process.env.DESIGN_PRINCIPLES_LATEST_ROOT ?? latestRoot()) : packageRoot;
  const baseline = Object.keys(since).length ? since : latest ? Object.fromEntries(loadAll(packageRoot).map((p) => [p.name, p.version])) : recordedVersions(process.cwd());
  const changes = changesSince(root, baseline);
  if (latest) {
    const latestPkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    out(`installed ${pkg.version}, latest ${latestPkg.version}${compare(latestPkg.version.split('-')[0], pkg.version.split('-')[0]) > 0 ? '  (update the dependency to get it)' : ''}`);
  } else if (!Object.keys(baseline).length) {
    out(`No ${COVERAGE_DIR}/ here, so everything in the installed version is listed. Pass --since <principle>=<version> to narrow it.`);
  }
  if (changes.length === 0) out('Nothing new.');
  // A change matters when it is a major or a minor, or when it touches the text of a rule; the rest is patch noise.
  const touches = (c) => !c.rules || c.rules.added.length + c.rules.changed.length + c.rules.gone.length > 0;
  const matters = (c) => c.level !== 'patch' || touches(c);
  const shown = flag('--major') ? changes.filter(matters) : changes;
  const order = { major: 0, minor: 1, patch: 2 };
  for (const c of [...shown].sort((a, b) => order[a.level] - order[b.level])) {
    const r = c.rules;
    const rules = !r ? '' : !touches(c) ? 'no rule text changed' : [r.added.length && `${r.added.length} new`, r.changed.length && `${r.changed.length} text changed`, r.gone.length && `${r.gone.length} retired`].filter(Boolean).join(', ');
    out(`${c.principle} ${c.version} (${c.level}): ${c.description}${rules ? `\n    rules: ${rules}` : ''}${flag('--paths') ? `\n    ${path.relative(process.cwd(), c.file)}` : ''}`);
  }
  if (shown.length < changes.length) out(`(${changes.length - shown.length} patch change(s) that touch no rule not shown; leave out --major to list them)`);
  return 0;
}

function reviewList(dir) {
  const principles = loadAll(packageRoot);
  const base = path.join(process.cwd(), dir);
  for (const p of principles) {
    for (const r of p.rules) {
      const file = coverageFile(base, p.name, r.key);
      if (!file) continue;
      const { data } = splitFrontmatter(fs.readFileSync(file, 'utf8'));
      if (data.status !== 'review') continue;
      out(`${r.key}  [${[data.lens ?? data.claude_rule ?? '?'].flat().join(', ')}]  looked at ${data.version ?? '?'}${data.legacy ? `  (legacy: ${data.legacy})` : ''}\n  ${r.statement}`);
    }
  }
  return 0;
}

function coverage() {
  if (flag('--help') || flag('-h')) {
    out(COVERAGE_HELP);
    return 0;
  }
  const dir = flag('--dir') || COVERAGE_DIR;
  const strict = flag('--strict');
  const all = flag('--all');
  if (args[0] === 'init') {
    const { created, kept } = initCoverage(packageRoot, process.cwd(), { dir, flat: Boolean(flag('--flat')) });
    out(`${created.length} file(s) written, ${kept} already there and left alone. Each new rule file is not-yet with a placeholder reason: replace it.`);
    return 0;
  }
  if (args[0] === 'move') {
    const flat = flag('--flat');
    const folders = flag('--folders');
    if (Boolean(flat) === Boolean(folders)) {
      console.error('Say which layout: design-principles coverage move --flat  or  --folders');
      return 2;
    }
    // The CLI changes nothing of the repository's files: it prints the commands, and the repository runs them.
    const { moves, rmdirs, kept, problems } = planMove(packageRoot, process.cwd(), { dir, flat: Boolean(flat) });
    for (const p of problems) console.error(`  - ${p}`);
    for (const m of moves) out(`git mv ${m.from} ${m.to}`);
    for (const d of rmdirs) out(`rmdir ${d}`);
    console.error(`${moves.length} file(s) to move ${flat ? 'flat into' : 'into principle folders under'} ${dir}/, ${kept} already there; nothing was changed, run the commands above.`);
    return problems.length ? 1 : 0;
  }
  if (flag('--review')) return reviewList(dir);
  if (args.length) {
    console.error(`Unknown coverage argument "${args[0]}". Try: design-principles coverage --help`);
    return 2;
  }
  const { errors, warnings, outdated, summary } = checkCoverage(packageRoot, process.cwd(), { dir });
  for (const e of errors) console.error(`  - ${e}`);
  if (warnings.length) {
    console.error(`${warnings.length} warning(s):`);
    for (const w of warnings) console.error(`  - ${w}`);
  }
  if (outdated.length) {
    // The rules whose text changed (or that are new) since the file was written need a look; the rest only follow a version that changed elsewhere.
    const needs = outdated.filter((o) => o.what !== 'same');
    const same = outdated.filter((o) => o.what === 'same');
    out(`${outdated.length} rule(s) last looked at against an older version (an upgrade to-do list):`);
    if (needs.length) out(`${needs.length} whose text changed, that are new, or that cannot be compared since then (read these):`);
    for (const o of needs) out(`  ${o.key}  looked at ${o.looked}, installed ${o.installed}${o.what === 'changed' ? '  (text changed)' : o.what === 'new' ? '  (new text)' : o.what === 'unknown' ? '  (no snapshot of the version you looked at to compare with)' : ''}`);
    if (same.length) {
      out(`${same.length} whose text is the same as when you looked; the principle changed around them (\`design-principles whatsnew --major\` says what), so a look is only for a major:`);
      if (all) for (const o of same) out(`  ${o.key}  looked at ${o.looked}, installed ${o.installed}`);
      else {
        const per = {};
        for (const o of same) per[o.principle] = (per[o.principle] ?? 0) + 1;
        for (const [name, n] of Object.entries(per).sort()) out(`  ${name}: ${n}`);
        out('  (--all lists each rule)');
      }
    }
  }
  out(`checked ${summary.checked ?? 0}, review ${summary.review ?? 0}, not-yet ${summary['not-yet'] ?? 0}, not-applicable ${summary['not-applicable'] ?? 0}${summary.legacy ? ` (${summary.legacy} with legacy breaches, baselined)` : ''}`);
  if (errors.length) {
    console.error(`COVERAGE: ${errors.length} problem(s)`);
    return 1;
  }
  return strict && outdated.length ? 1 : 0;
}

function refs() {
  const { found, problems } = findRefs(packageRoot, process.cwd());
  for (const [key, where] of [...found].sort()) out(`${key}\n${where.map((w) => `  ${w.file}:${w.line}`).join('\n')}`);
  if (found.size === 0) out(`No rule keys referred to outside ${COVERAGE_DIR}/ (the coverage files are checked by \`coverage\`; this lists where Claude rules, checks, docs and code name a key).`);
  for (const p of problems) console.error(`  - ${p}`);
  if (problems.length) console.error(`REFS: ${problems.length} reference(s) to a key that no longer exists`);
  return problems.length ? 1 : 0;
}

function check() {
  const errors = checkStructure(packageRoot);
  for (const e of errors) console.error(`  - ${e}`);
  if (errors.length) console.error(`STRUCTURE: ${errors.length} problem(s)`);
  else out('OK: structure');
  return errors.length ? 1 : 0;
}

const command = args.shift();
const commands = { show: () => show(args[0] ?? ''), list, whatsnew, coverage, refs, check };
if (!command || command === '--help' || command === '-h') {
  out(HELP);
  exit(0);
} else if (command === '--version' || command === '-v') {
  out(pkg.version);
  exit(0);
} else if (!commands[command]) {
  console.error(`Unknown command "${command}".\n\n${HELP}`);
  exit(2);
} else {
  exit(commands[command]());
}
