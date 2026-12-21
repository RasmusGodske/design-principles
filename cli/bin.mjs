#!/usr/bin/env node
// design-principles: read the principles in the installed version, and check how a repository follows them.
// It never writes code or changes a file that exists; `coverage init` only adds missing coverage files.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COVERAGE_DIR, adoptedFamilies, planBump, checkCoverage, coverageFile, initCoverage, planMove, sourceInfo } from './lib/coverage.mjs';
import { FAMILIES, KEY_PATTERN, loadAll, loadPrinciple, parseEnforcementIndex, principlesDir, readText, walk } from './lib/model.mjs';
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
  coverage [--dir <dir>] [--strict]      check ${COVERAGE_DIR}/ against the installed rules of the adopted families ("families" in sources.json; default code, ux, shared); lists what is out of date
  coverage init [--dir <dir>] [--flat] [--families <list>]  write a not-yet file (placeholder reason) for every rule of the adopted families that has none,
                                         and a sources.json naming them if there is none; never overwrites a file
  coverage --review                      the rules marked "review", with their lens: what a review agent focuses on
  lens <name|path>                       a review lens with the words of each rule its points cite (a point cites a key; the CLI supplies the statement)
  refs                                   where this repository refers to each rule key; fails on a key that no longer exists
  check                                  the structural checks of the principles themselves (for contributors)

Run it from the root of the repository you are checking.`;

const COVERAGE_HELP = `design-principles coverage: how this repository follows the principles, one file per rule in ${COVERAGE_DIR}/

  coverage [--dir <dir>] [--strict]   check the files against the installed rules; lists the rules to look at again: text changed, new, or named by a change file (--strict: fails on those only)
  coverage init [--dir <dir>] [--flat] [--families <list>]  write a not-yet file with a placeholder reason for every rule of the adopted families that has none,
                                      and a sources.json naming the families if there is none (default code,ux,shared); never overwrites a file
  coverage bump                       print the commands that move the version of every file whose rule is unchanged (and named by no change file) to the installed one (changes nothing)
  coverage move --flat|--folders      print the git mv commands that take the files to the flat layout, or into one folder per principle (changes nothing)
  coverage --all                      also list, rule by rule, those whose text is unchanged since the file was written (nothing to do for them)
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
    out(`  principle: ${p.name} ${p.version}${p.family ? ` (${p.family})` : ''}`);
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
  out(`${p.name} ${p.version ?? 'unreleased'}${p.family ? ` (${p.family})` : ''}   ${path.relative(process.cwd(), path.join(p.dir, 'README.md'))}`);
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
  const adopted = adoptedFamilies(process.cwd()).families;
  const baseline = Object.keys(since).length ? since : latest ? Object.fromEntries(loadAll(packageRoot).map((p) => [p.name, p.version])) : recordedVersions(process.cwd());
  const changes = changesSince(root, baseline, { families: adopted });
  if (latest) {
    const latestPkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
    out(`installed ${pkg.version}, latest ${latestPkg.version}${compare(latestPkg.version.split('-')[0], pkg.version.split('-')[0]) > 0 ? '  (update the dependency to get it)' : ''}`);
  } else if (!Object.keys(baseline).length) {
    out(`No ${COVERAGE_DIR}/ here, so everything in the installed version is listed. Pass --since <principle>=<version> to narrow it.`);
  }
  if (changes.length === 0) out('Nothing new.');
  // A change matters when it is a major or a minor, or when it touches the text of a rule; the rest is patch noise.
  const touches = (c) => !c.rules || c.rules.added.length + c.rules.changed.length + c.rules.gone.length + c.touches.length > 0;
  const matters = (c) => c.level !== 'patch' || touches(c);
  const shown = flag('--major') ? changes.filter(matters) : changes;
  const order = { major: 0, minor: 1, patch: 2 };
  for (const c of [...shown].sort((a, b) => order[a.level] - order[b.level])) {
    const r = c.rules;
    const rules = !r ? '' : !touches(c) ? 'no rule text changed' : [r.added.length && `${r.added.length} new`, r.changed.length && `${r.changed.length} text changed`, r.gone.length && `${r.gone.length} retired`].filter(Boolean).join(', ');
    out(`${c.principle} ${c.version} (${c.level}): ${c.description}${rules ? `\n    rules: ${rules}` : ''}${c.touches.length ? `\n    touches: ${c.touches.join(', ')}` : ''}${flag('--paths') ? `\n    ${path.relative(process.cwd(), c.file)}` : ''}`);
  }
  if (shown.length < changes.length) out(`(${changes.length - shown.length} patch change(s) that touch no rule not shown; leave out --major to list them)`);
  return 0;
}

function reviewList(dir) {
  const principles = loadAll(packageRoot, { families: adoptedFamilies(process.cwd(), dir).families });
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
    const askedFamilies = flag('--families');
    const families = typeof askedFamilies === 'string' ? askedFamilies.split(',').map((f) => f.trim()).filter(Boolean) : null;
    const unknown = (families ?? []).filter((f) => !FAMILIES.includes(f));
    if (unknown.length || askedFamilies === true) {
      console.error(`--families takes a comma-separated list of: ${FAMILIES.join(', ')}${unknown.length ? ` (not ${unknown.join(', ')})` : ''}`);
      return 2;
    }
    if (families && readText(path.join(process.cwd(), dir, 'sources.json')) !== null) console.error(`${dir}/sources.json exists, so --families is ignored: its \`families\` (or the default, code, ux and shared) decides which rules get a file.`);
    const { created, kept } = initCoverage(packageRoot, process.cwd(), { dir, flat: Boolean(flag('--flat')), families });
    out(`${created.length} file(s) written, ${kept} already there and left alone. Each new rule file is not-yet with a placeholder reason: replace it.`);
    return 0;
  }
  if (args[0] === 'bump') {
    // The CLI changes nothing of the repository's files: it prints the commands, and the repository runs them.
    const { errors, commands, files, left } = planBump(packageRoot, process.cwd(), { dir });
    for (const e of errors) console.error(`  - ${e}`);
    for (const cmd of commands) out(cmd);
    console.error(`${files} file(s) whose rule asks nothing new to move forward; nothing was changed, run the commands above. ${left} rule(s) still to look at (run \`design-principles coverage\`).`);
    return errors.length ? 1 : 0;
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
  const { errors, warnings, outdated, unchanged, summary } = checkCoverage(packageRoot, process.cwd(), { dir });
  for (const e of errors) console.error(`  - ${e}`);
  if (warnings.length) {
    console.error(`${warnings.length} warning(s):`);
    for (const w of warnings) console.error(`  - ${w}`);
  }
  if (outdated.length) {
    // Only a rule whose text changed, a new one, or one a change file names asks for a look.
    out(`${outdated.length} rule(s) to look at again (an upgrade to-do list): their text changed, they are new, a change file names them, or there is no snapshot of the version you looked at to compare with:`);
    for (const o of outdated) out(`  ${o.key}  looked at ${o.looked}, installed ${o.installed}${{ changed: '  (text changed)', new: '  (new text)', touched: '  (named by a change file: see whatsnew)', unknown: '  (no snapshot to compare with)' }[o.what] ?? ''}`);
  }
  if (unchanged.length) {
    out(`${unchanged.length} rule(s) whose text is the same as when you looked and that no change file names: nothing to do. \`design-principles coverage bump\` prints the commands that move their version forward${all ? ':' : ' (--all lists them).'}`);
    if (all) for (const o of unchanged) out(`  ${o.key}  looked at ${o.looked}, installed ${o.installed}`);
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

/**
 * A review lens, with the words of every rule it cites. A lens point cites a rule key (`- **DM17.** \`deep-modules.public-surface-only\`:
 * what to look at here`) and the statement comes from the installed version, so the lens holds only what to look at in this repository.
 */
function lens() {
  const dir = flag('--dir') || COVERAGE_DIR;
  const target = args[0];
  if (!target) {
    console.error('Say which lens: design-principles lens <name in sources.json | path>');
    return 2;
  }
  let files = [target];
  const sourcesText = readText(path.join(process.cwd(), dir, 'sources.json'));
  const entry = sourcesText === null ? undefined : (() => { try { return JSON.parse(sourcesText).lenses?.[target]; } catch { return undefined; } })();
  if (entry !== undefined) files = sourceInfo(entry)?.files ?? [];
  const keys = new Map(loadAll(packageRoot).flatMap((p) => [...p.rules.map((r) => [r.key, { ...r, retired: false }]), ...p.retired.map((r) => [r.key, { ...r, retired: true }])]));
  let problems = 0;
  for (const file of files) {
    const text = readText(path.resolve(process.cwd(), file));
    if (text === null) {
      console.error(`  - ${file} does not exist`);
      problems += 1;
      continue;
    }
    for (const line of text.split(/\r?\n/)) {
      out(line);
      for (const [, key] of line.matchAll(/`([a-z0-9-]+\.[a-z0-9-]+)`/g)) {
        const rule = keys.get(key);
        if (!rule) {
          if (KEY_PATTERN.test(key) && /^\s*(?:[-*]\s+)?(?:\*\*)?[A-Za-z]*\d+[.)]/.test(line)) {
            console.error(`  - "${key}" is cited by a lens point and is not a rule of the installed version`);
            problems += 1;
          }
          continue;
        }
        out(`      > ${rule.statement}${rule.retired ? '  (retired: remove this point)' : ''}${rule.appliesWhen ? `  [applies when ${rule.appliesWhen}]` : ''}`);
        if (rule.retired) problems += 1;
      }
    }
  }
  if (problems) console.error(`LENS: ${problems} problem(s)`);
  return problems ? 1 : 0;
}

function check() {
  const errors = checkStructure(packageRoot);
  for (const e of errors) console.error(`  - ${e}`);
  if (errors.length) console.error(`STRUCTURE: ${errors.length} problem(s)`);
  else out('OK: structure');
  return errors.length ? 1 : 0;
}

const command = args.shift();
const commands = { show: () => show(args[0] ?? ''), list, whatsnew, coverage, lens, refs, check };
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
