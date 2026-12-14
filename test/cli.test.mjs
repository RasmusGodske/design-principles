import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { CHANGE, RULES, fixture, tmp, write } from './helpers.mjs';

const bin = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../cli/bin.mjs');

/** Run the CLI as a user would: a real process in a repository directory, against a package root. */
function run(args, { cwd, root, env = {} } = {}) {
  const r = spawnSync(process.execPath, [bin, ...args], { cwd: cwd ?? tmp(), encoding: 'utf8', env: { ...process.env, DESIGN_PRINCIPLES_ROOT: root, ...env } });
  return { code: r.status, out: r.stdout, err: r.stderr };
}

const released = () => fixture({ version: '1.0.0', next: false });

function coverage(repo, files, sources = { checks: { 'arch-test': { files: { test: 'tests/arch.php' }, baseline: 'tests/arch-baseline.json' } }, lenses: { structure: { files: { checklist: 'lenses/structure.md' }, baseline: 'lenses/structure-baseline.txt' } }, claude_rules: {} }) {
  write(repo, 'design-principle-coverage/sources.json', JSON.stringify(sources));
  write(repo, 'tests/arch.php', '<?php');
  write(repo, 'lenses/structure.md', '# lens');
  write(repo, 'tests/arch-baseline.json', '["old/one"]');
  write(repo, 'lenses/structure-baseline.txt', 'two old modules\n');
  for (const [key, text] of Object.entries(files)) write(repo, `design-principle-coverage/alpha/${key}.md`, text);
}
const file = (status, extra = '', body = 'Every module publishes through its public folder; the architecture test proves it.', version = '1.0.0') => `---\nstatus: ${status}\n${extra}version: ${version}\n---\n\n${body}\n`;

test('--help and --version', () => {
  const { root } = released();
  assert.match(run(['--help'], { root }).out, /show <key\|principle>/);
  assert.equal(run(['--version'], { root }).out.trim(), '1.0.0');
  assert.equal(run(['nope'], { root }).code, 2);
});

test('show: a rule by key, with the principle and its enforcement section', () => {
  const { root } = released();
  const r = run(['show', 'alpha.one'], { root });
  assert.equal(r.code, 0);
  assert.match(r.out, /alpha\.one\n  The statement of alpha\.one/);
  assert.match(r.out, /principle: alpha 1\.0\.0/);
  assert.match(r.out, /enforcement: not worth enforcing/);
});

test('show: lists the guides of a rule and marks a stub as the idea only', () => {
  const { root, dir } = fixture({ version: '1.0.0', next: false });
  write(dir, 'enforcement/index.md', '---\ntype: lookup-reference\ntitle: E\ndescription: E.\n---\n\n## Easy to check mechanically\n- `alpha.one`: x\n\n## Not worth enforcing\n- `alpha.two`: x\n');
  write(dir, 'enforcement/alpha.one/README.md', '# one\n');
  write(dir, 'enforcement/alpha.one/rust.md', '---\nstatus: not-written-yet\n---\n\n## The idea\n\nx\n');
  write(dir, 'enforcement/alpha.one/laravel.md', '---\nstatus: written\n---\n');
  const r = run(['show', 'alpha.one'], { root });
  assert.match(r.out, /laravel\.md, .*rust\.md \(not written yet: the idea only\)/);
  assert.doesNotMatch(r.out, /laravel\.md \(not written/);
});

test('show: an "Applies when" line under a rule is printed, and an indented line elsewhere is ignored', () => {
  const { root, dir } = fixture({ version: '1.0.0', next: false });
  const rules = fs.readFileSync(path.join(dir, 'rules.md'), 'utf8')
    .replace(/(- `alpha\.one`: .*)\n/, '$1\n  Applies when: the project has a frontend.\n');
  write(dir, 'rules.md', rules);
  const one = run(['show', 'alpha.one'], { root }).out;
  assert.match(one, /applies when: the project has a frontend\. \(otherwise mark it not-applicable\)/);
  assert.doesNotMatch(run(['show', 'alpha.two'], { root }).out, /applies when/);
  assert.match(run(['show', 'alpha'], { root }).out, /alpha\.one: .*\[applies when the project has a frontend\.\]/);
});

test('whatsnew: majors first, rules touched named, --major leaves out patches that touch no rule, paths only on request', () => {
  const { root, dir } = fixture({ keys: ['alpha.one', 'alpha.two'], version: '1.0.0', next: false });
  const snap = (v, keys, words = 'The statement of') => {
    write(dir, `changes/${v}/change.md`, CHANGE());
    write(dir, `changes/${v}/snapshot/rules.md`, `---\ntype: lookup-reference\ntitle: R\ndescription: R.\n---\n\n## Rules\n${keys.map((k) => `- \`${k}\`: ${words} ${k} in a full sentence.`).join('\n')}\n\n## Retired\n`);
  };
  snap('1.0.0', ['alpha.one']);
  snap('1.0.1', ['alpha.one']);
  snap('1.1.0', ['alpha.one', 'alpha.two']);
  snap('2.0.0', ['alpha.one', 'alpha.two'], 'A stricter statement of');
  const all = run(['whatsnew', '--since', 'alpha=0.0.1'], { root }).out;
  assert.ok(all.indexOf('alpha 2.0.0 (major)') < all.indexOf('alpha 1.1.0 (minor)'));
  assert.ok(all.indexOf('alpha 1.1.0 (minor)') < all.indexOf('alpha 1.0.1 (patch)'));
  assert.match(all, /alpha 1\.0\.1 \(patch\).*\n    rules: no rule text changed/);
  assert.match(all, /alpha 1\.1\.0 \(minor\).*\n    rules: 1 new/);
  assert.match(all, /alpha 2\.0\.0 \(major\).*\n    rules: 2 text changed/);
  assert.doesNotMatch(all, /change\.md/);
  const major = run(['whatsnew', '--since', 'alpha=0.0.1', '--major'], { root }).out;
  assert.doesNotMatch(major, /1\.0\.1/);
  assert.match(major, /1 patch change\(s\) that touch no rule not shown/);
  assert.match(run(['whatsnew', '--since', 'alpha=1.0.0', '--paths'], { root }).out, /change\.md/);
});

test('show: an unknown key fails with a hint; a retired key says so; a principle lists its rules', () => {
  const { root } = fixture({ version: '1.0.0', next: false, retired: ['alpha.old'] });
  const unknown = run(['show', 'alpha.nope'], { root });
  assert.equal(unknown.code, 1);
  assert.match(unknown.err, /No rule or principle "alpha.nope"/);
  assert.match(run(['show', 'alpha.old'], { root }).out, /\(retired\)/);
  const whole = run(['show', 'alpha'], { root });
  assert.match(whole.out, /^alpha 1\.0\.0/);
  assert.match(whole.out, /alpha\.two: The statement/);
});

test('list: principles with versions and keys, retired on request', () => {
  const { root } = fixture({ version: '1.0.0', next: false, retired: ['alpha.old'] });
  assert.match(run(['list'], { root }).out, /alpha 1\.0\.0\n  alpha\.one\n  alpha\.two\n$/);
  assert.match(run(['list', '--retired'], { root }).out, /alpha\.old {2}\(retired\)/);
});

test('whatsnew: change files newer than what the repository last looked at', () => {
  const { root, dir } = released();
  write(dir, 'changes/1.1.0/change.md', CHANGE().replace('Initial keyed version.', 'A new rule about modules.'));
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n') });
  const r = run(['whatsnew'], { root, cwd: repo });
  assert.equal(r.code, 0);
  assert.match(r.out, /alpha 1\.1\.0 \(minor\): A new rule about modules\./);
  assert.doesNotMatch(r.out, /alpha 1\.0\.0/);
});

test('whatsnew: with no coverage everything is listed; with nothing newer, nothing is', () => {
  const { root } = released();
  const r = run(['whatsnew'], { root });
  assert.match(r.out, /No design-principle-coverage\/ here/);
  assert.match(r.out, /alpha 1\.0\.0 \(major\): Initial keyed version\./);
  assert.match(run(['whatsnew', '--since', 'alpha=1.0.0'], { root }).out, /Nothing new\./);
});

test('whatsnew: a principle with no changes yet adds nothing and does not fail', () => {
  const { root } = fixture(); // only changes/next, no released version
  const r = run(['whatsnew'], { root });
  assert.equal(r.code, 0);
  assert.match(r.out, /Nothing new\./);
});

test('whatsnew --latest: compares with the newest published version', () => {
  const installed = released();
  const latest = released();
  write(latest.dir, 'changes/1.1.0/change.md', CHANGE().replace('Initial keyed version.', 'Newer rule.'));
  write(latest.root, 'package.json', JSON.stringify({ name: '@x/design-principles', version: '1.2.0' }));
  const r = run(['whatsnew', '--latest'], { root: installed.root, env: { DESIGN_PRINCIPLES_LATEST_ROOT: latest.root } });
  assert.match(r.out, /installed 1\.0\.0, latest 1\.2\.0 {2}\(update the dependency/);
  assert.match(r.out, /alpha 1\.1\.0 \(minor\): Newer rule\./);
});

test('coverage: a complete, honest repository passes', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, {
    'alpha.one': file('checked', 'check: arch-test\n'),
    'alpha.two': file('not-yet', '', 'Not enforced yet: three legacy modules still import each other, tracked in the baseline.'),
  });
  const r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /checked 1, review 0, not-yet 1, not-applicable 0/);
});

test('coverage: the spaced spelling of a status still passes, with a warning that names the new one', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, {
    'alpha.one': file('not yet', '', 'Not enforced yet: three legacy modules still import each other, tracked in the baseline.'),
    'alpha.two': file('not applicable', '', 'This repository has no modules to publish through, so the rule has nothing to hold on.'),
  });
  const r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.err, /1 warning\(s\)/);
  assert.match(r.err, /2 file\(s\) spell a status with a space/);
  assert.match(r.out, /not-yet 1, not-applicable 1/);
});

test('coverage init: writes a not-yet file per missing rule, never overwrites, and the result passes with a warning per placeholder', () => {
  const { root } = released();
  const repo = tmp();
  write(repo, 'design-principle-coverage/alpha/alpha.one.md', file('review', 'lens: structure\n'));
  write(repo, 'design-principle-coverage/sources.json', JSON.stringify({ lenses: { structure: 'lenses/structure.md' } }));
  write(repo, 'lenses/structure.md', '# lens');
  const kept = fs.readFileSync(path.join(repo, 'design-principle-coverage/alpha/alpha.one.md'), 'utf8');
  const r = run(['coverage', 'init'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /1 file\(s\) written, 1 already there/);
  assert.equal(fs.readFileSync(path.join(repo, 'design-principle-coverage/alpha/alpha.one.md'), 'utf8'), kept);
  assert.match(fs.readFileSync(path.join(repo, 'design-principle-coverage/alpha/alpha.two.md'), 'utf8'), /^---\nstatus: not-yet\nversion: 1\.0\.0\n---\n\nNot looked at yet\./);
  assert.equal(JSON.parse(fs.readFileSync(path.join(repo, 'design-principle-coverage/sources.json'), 'utf8')).lenses.structure, 'lenses/structure.md');
  const check = run(['coverage'], { root, cwd: repo });
  assert.equal(check.code, 0, check.err);
  assert.match(check.err, /alpha\.two\.md: the reason is still the placeholder/);
  assert.match(run(['coverage', 'init'], { root, cwd: repo }).out, /0 file\(s\) written, 2 already there/);
});

test('coverage init in an empty repository creates sources.json and every file', () => {
  const { root } = released();
  const repo = tmp();
  assert.match(run(['coverage', 'init'], { root, cwd: repo }).out, /3 file\(s\) written/);
  assert.ok(fs.existsSync(path.join(repo, 'design-principle-coverage/sources.json')));
  assert.equal(run(['coverage'], { root, cwd: repo }).code, 0);
});

test('coverage: an unknown argument fails; init beats --review', () => {
  const { root } = released();
  const repo = tmp();
  assert.equal(run(['coverage', 'foo'], { root, cwd: repo }).code, 2);
  assert.match(run(['coverage', 'init', '--review'], { root, cwd: repo }).out, /file\(s\) written/);
});

test('coverage --help prints help and does not check anything', () => {
  const { root } = released();
  const r = run(['coverage', '--help'], { root, cwd: tmp() });
  assert.equal(r.code, 0);
  assert.match(r.out, /coverage init/);
  assert.match(r.out, /not-yet/);
});

test('coverage: a check or lens may name several sources, and an entry may keep several files, each under a key, and carry a note', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, {
    'alpha.one': file('checked', 'check: [arch-test, scanner]\n'),
    'alpha.two': file('review', 'lens:\n  - structure\n  - tooling\n'),
  }, {
    checks: { 'arch-test': { files: { test: 'tests/arch.php' } }, scanner: { files: { test: 'tests/arch.php', config: 'tests/scan.php' }, note: 'one step of the pipeline, over two files' } },
    lenses: { structure: { files: { checklist: 'lenses/structure.md' } }, tooling: { files: { checklist: 'lenses/structure.md' }, note: 'point 3 only' } },
    claude_rules: {},
  });
  write(repo, 'tests/scan.php', '<?php');
  let r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(run(['coverage', '--review'], { root, cwd: repo }).out, /alpha\.two {2}\[structure, tooling\]/);
  fs.rmSync(path.join(repo, 'tests/scan.php'));
  r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /check "scanner" points at tests\/scan\.php, which does not exist/);
  coverage(repo, { 'alpha.one': file('checked', 'check: [arch-test, nope]\n'), 'alpha.two': file('review', 'lens: structure\n') });
  assert.match(run(['coverage'], { root, cwd: repo }).err, /check "nope" is not in sources\.json/);
});

test('coverage: an empty list names nothing, and an entry with no files is said to have none', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('checked', 'check: []\n'), 'alpha.two': file('review', 'lens: []\n') });
  let r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /alpha\.one\.md: `check:` names the check/);
  assert.match(r.err, /alpha\.two\.md: `lens:` or `claude_rule:` names what reviews it/);
  coverage(repo, { 'alpha.one': file('checked', 'check:\n'), 'alpha.two': file('checked', 'check: [bad, empty]\n') }, { checks: { bad: { note: 'x' }, empty: { files: {} } }, lenses: {}, claude_rules: {} });
  r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /alpha\.one\.md: `check:` names the check/);
  assert.match(r.err, /check "bad" has no files in sources\.json/);
  assert.match(r.err, /check "empty" has no files in sources\.json/);
});

test('coverage: legacy names the sources.json entry whose baseline lists old breaches, and counts', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, {
    'alpha.one': file('checked', 'check: arch-test\nlegacy: arch-test\n'),
    'alpha.two': file('review', 'lens: structure\nlegacy: structure\n'),
  });
  let r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /checked 1, review 1, not-yet 0, not-applicable 0 \(2 with legacy breaches, baselined\)/);
  assert.match(run(['coverage', '--review'], { root, cwd: repo }).out, /alpha\.two {2}\[structure\].*\(legacy: structure\)/);
  // not an entry, free text, an entry without a baseline, a missing baseline file
  coverage(repo, { 'alpha.one': file('not-yet', 'legacy: arch-test\n', 'Not guarded yet: nothing checks it.'), 'alpha.two': file('checked', 'check: arch-test\nlegacy: baseline in arch-test\n') });
  r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /alpha\.one\.md: `legacy:` goes with `checked` or `review`/);
  assert.match(r.err, /alpha\.two\.md: `legacy:` names an entry of sources\.json .*not "baseline in arch-test"/);
  coverage(repo, { 'alpha.one': file('checked', 'check: arch-test\nlegacy: arch-test\n'), 'alpha.two': file('review', 'lens: structure\nlegacy: structure\n') }, { checks: { 'arch-test': { files: { test: 'tests/arch.php' } } }, lenses: { structure: { files: { checklist: 'lenses/structure.md' }, baseline: 'lenses/gone.txt' } }, claude_rules: {} });
  r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /alpha\.one\.md: `legacy: arch-test`: the entry has no `baseline`/);
  assert.match(r.err, /alpha\.two\.md: `legacy: structure`: the baseline lenses\/gone\.txt does not exist/);
});

test('coverage: an empty baseline says legacy can go; the earlier source forms still read, with one warning', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('checked', 'check: arch-test\nlegacy: arch-test\n'), 'alpha.two': file('review', 'lens: structure\n') });
  write(repo, 'tests/arch-baseline.json', '[]');
  let r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.err, /the baseline tests\/arch-baseline\.json of "arch-test" is empty: remove `legacy:`/);
  assert.doesNotMatch(r.out, /legacy breaches/);
  coverage(repo, { 'alpha.one': file('checked', 'check: arch-test\n'), 'alpha.two': file('review', 'lens: structure\n') }, { checks: { 'arch-test': 'tests/arch.php' }, lenses: { structure: ['lenses/structure.md'] }, claude_rules: {} });
  r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.err, /2 source\(s\) in sources\.json are in the earlier form/);
});

test('coverage: files may sit flat in the coverage folder, not in both places; init --flat writes them flat', () => {
  const { root } = released();
  const repo = tmp();
  write(repo, 'design-principle-coverage/sources.json', JSON.stringify({ checks: { 'arch-test': 'tests/arch.php' }, lenses: {}, claude_rules: {} }));
  write(repo, 'tests/arch.php', '<?php');
  write(repo, 'design-principle-coverage/alpha.one.md', file('checked', 'check: arch-test\n'));
  write(repo, 'design-principle-coverage/alpha.two.md', file('not-yet', '', 'Not guarded yet: nothing checks it.'));
  assert.equal(run(['coverage'], { root, cwd: repo }).code, 0);
  write(repo, 'design-principle-coverage/alpha/alpha.two.md', file('not-yet', '', 'Not guarded yet: nothing checks it.'));
  assert.match(run(['coverage'], { root, cwd: repo }).err, /a second file for "alpha\.two"/);
  // loose files that are no key (a README, a dotfile) are ignored, as before; a key that is not a rule fails
  fs.rmSync(path.join(repo, 'design-principle-coverage/alpha/alpha.two.md'));
  write(repo, 'design-principle-coverage/README.md', '# About\n');
  write(repo, 'design-principle-coverage/.gitkeep', '');
  assert.equal(run(['coverage'], { root, cwd: repo }).code, 0);
  write(repo, 'design-principle-coverage/alpha.typo.md', file('not-yet', '', 'Not guarded yet: nothing checks it.'));
  assert.match(run(['coverage'], { root, cwd: repo }).err, /"alpha\.typo" is not a rule of the installed version/);
  const empty = tmp();
  assert.match(run(['coverage', 'init', '--flat'], { root, cwd: empty }).out, /3 file\(s\) written/);
  assert.ok(fs.existsSync(path.join(empty, 'design-principle-coverage/alpha.one.md')));
  assert.equal(run(['coverage'], { root, cwd: empty }).code, 0);
});

test('whatsnew: flat coverage files record the versions too, so older changes are not listed as new', () => {
  const { root, dir } = released();
  write(dir, 'changes/1.1.0/change.md', CHANGE().replace('Initial keyed version.', 'A new rule about modules.'));
  const repo = tmp();
  write(repo, 'design-principle-coverage/alpha.one.md', file('not-yet', '', 'Not guarded yet: nothing checks it.'));
  const r = run(['whatsnew'], { root, cwd: repo });
  assert.match(r.out, /alpha 1\.1\.0 \(minor\): A new rule about modules\./);
  assert.doesNotMatch(r.out, /alpha 1\.0\.0/);
});

test('coverage: a lens may name one point of its checklist, which must exist', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure#2\n'), 'alpha.two': file('review', 'lens: [structure#1, structure]\n') });
  write(repo, 'lenses/structure.md', '# Structure\n\n1. First point.\n2. **Second point.**\n3. **Third.** text\n');
  assert.equal(run(['coverage'], { root, cwd: repo }).code, 0);
  coverage(repo, { 'alpha.one': file('review', 'lens: structure#7\n'), 'alpha.two': file('review', 'lens: structure#x\n') });
  write(repo, 'lenses/structure.md', '# Structure\n\n1. First point.\n2. **Second point.**\n');
  const r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /review lens "structure" has no point 7/);
  assert.match(r.err, /review lens "structure" has no point x/);
  coverage(repo, { 'alpha.one': file('review', 'lens: structure#1#2\n'), 'alpha.two': file('review', 'lens: structure#1\n') });
  assert.match(run(['coverage'], { root, cwd: repo }).err, /one point only/);
});

test('coverage: no folder, a missing file, an unknown key, a retired key all fail', () => {
  const { root } = fixture({ version: '1.0.0', next: false, retired: ['alpha.old'] });
  assert.match(run(['coverage'], { root }).err, /does not exist/);
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('checked', 'check: arch-test\n'), 'alpha.zzz': file('checked', 'check: arch-test\n'), 'alpha.old': file('checked', 'check: arch-test\n') });
  const r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /alpha\/alpha\.two\.md: missing/);
  assert.match(r.err, /"alpha\.zzz" is not a rule of the installed version/);
  assert.match(r.err, /"alpha\.old" is a retired rule/);
});

test('coverage: a check or lens that does not exist, no reason, bad status, no version', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, {
    'alpha.one': file('checked', 'check: no-such-check\n'),
    'alpha.two': file('not-applicable', '', 'No.'),
  });
  write(repo, 'design-principle-coverage/alpha/alpha.three.md', '');
  let r = run(['coverage'], { root, cwd: repo });
  assert.match(r.err, /check "no-such-check" is not in sources\.json/);
  assert.match(r.err, /"not-applicable" must say why/);
  coverage(repo, { 'alpha.one': file('maybe'), 'alpha.two': '---\nstatus: review\nlens: structure\n---\n\nReviewed by the structure lens.\n' });
  r = run(['coverage'], { root, cwd: repo });
  assert.match(r.err, /status is one of: checked, review, not-yet, not-applicable \(got "maybe"\)/);
  assert.match(r.err, /`version` is the principle version/);
});

test('coverage: a lens whose file is missing fails; a file naming a stale or future version', () => {
  const { root, dir } = released();
  write(dir, 'changes/1.1.0/change.md', CHANGE());
  write(dir, 'changes/1.1.0/snapshot/README.md', '# Alpha\n');
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n', undefined, '1.0.0'), 'alpha.two': file('review', 'lens: structure\n', undefined, '1.0.0') }, { checks: {}, lenses: { structure: 'lenses/missing.md' }, claude_rules: {} });
  let r = run(['coverage'], { root, cwd: repo });
  assert.match(r.err, /review lens "structure" points at lenses\/missing\.md, which does not exist/);
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n', undefined, '1.0.0'), 'alpha.two': file('review', 'lens: structure\n', undefined, '3.0.0') });
  r = run(['coverage', '--all'], { root, cwd: repo });
  assert.match(r.out, /alpha\.one {2}looked at 1\.0\.0, installed 1\.1\.0/);
  assert.match(r.err, /version 3\.0\.0 is newer than the installed alpha 1\.1\.0/);
});

test('coverage: the to-do names only the rules whose text changed, and counts the rest', () => {
  const { root, dir } = released();
  write(dir, 'changes/1.1.0/change.md', CHANGE());
  write(dir, 'changes/1.1.0/snapshot/README.md', '# Alpha\n');
  write(dir, 'rules.md', fs.readFileSync(path.join(dir, 'rules.md'), 'utf8').replace('The statement of alpha.one in a full sentence.', 'A stricter statement of alpha.one in a full sentence.'));
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n', undefined, '1.0.0'), 'alpha.two': file('review', 'lens: structure\n', undefined, '1.0.0') });
  write(repo, 'lenses/structure.md', '# S\n');
  const r = run(['coverage'], { root, cwd: repo });
  assert.match(r.out, /1 rule\(s\) to look at again.*\n {2}alpha\.one {2}looked at 1\.0\.0, installed 1\.1\.0 {2}\(text changed\)/);
  assert.match(r.out, /1 rule\(s\) whose text is the same as when you looked and that no change file names: nothing to do\. `design-principles coverage bump`/);
  assert.equal(run(['coverage', '--strict'], { root, cwd: repo }).code, 1);
  assert.doesNotMatch(r.out, /alpha\.two {2}looked/);
});

test('coverage: a lens point may carry a label, like DM17', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure#DM17\n'), 'alpha.two': file('review', 'lens: structure#DM2\n') });
  write(repo, 'lenses/structure.md', '# S\n\n- **DM17.** First.\n- **DM3.** Second.\n');
  const r = run(['coverage'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /no point DM2/);
  assert.doesNotMatch(r.err, /no point DM17/);
});

test('coverage move: prints the git mv commands and changes nothing; a taken target, an unknown key and a missing layout are reported', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('not-yet', '', 'Not guarded yet: nothing checks it.'), 'alpha.two': file('not-yet', '', 'Not guarded yet: nothing checks it.') });
  let r = run(['coverage', 'move', '--flat'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /git mv design-principle-coverage\/alpha\/alpha\.one\.md design-principle-coverage\/alpha\.one\.md/);
  assert.match(r.out, /rmdir design-principle-coverage\/alpha/);
  assert.match(r.err, /2 file\(s\) to move flat into .*nothing was changed/);
  assert.ok(fs.existsSync(path.join(repo, 'design-principle-coverage/alpha/alpha.one.md')), 'nothing moved');
  r = run(['coverage', 'move', '--folders'], { root, cwd: repo });
  assert.match(r.err, /0 file\(s\) to move into principle folders under .*2 already there/);
  write(repo, 'design-principle-coverage/alpha.one.md', file('not-yet', '', 'Not guarded yet: nothing checks it.'));
  write(repo, 'design-principle-coverage/alpha/alpha.gone.md', file('not-yet', '', 'Not guarded yet: nothing checks it.'));
  r = run(['coverage', 'move', '--folders'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /alpha\.one\.md exists already, not moved/);
  assert.match(r.err, /"alpha\.gone" is not a rule of the installed version, left where it is/);
  assert.equal(run(['coverage', 'move', '--flat', '--folders'], { root, cwd: repo }).code, 2);
  assert.equal(run(['coverage', 'move'], { root, cwd: repo }).code, 2);
});

test('coverage: a file naming a version with no snapshot is listed as one that cannot be compared', () => {
  const { root, dir } = released();
  write(dir, 'changes/1.1.0/change.md', CHANGE());
  write(dir, 'changes/1.1.0/snapshot/README.md', '# Alpha\n');
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('not-yet', '', 'Not guarded yet: nothing checks it.', '0.9.0'), 'alpha.two': file('not-yet', '', 'Not guarded yet: nothing checks it.', '1.1.0') });
  const r = run(['coverage'], { root, cwd: repo });
  assert.match(r.out, /alpha\.one {2}looked at 0\.9\.0, installed 1\.1\.0 {2}\(no snapshot to compare with\)/);
});

test('coverage: a stale version on an unchanged rule asks nothing, not even of --strict', () => {
  const { root, dir } = released();
  write(dir, 'changes/1.1.0/change.md', CHANGE());
  write(dir, 'changes/1.1.0/snapshot/README.md', '# Alpha\n');
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n'), 'alpha.two': file('review', 'lens: structure\n') });
  const lenient = run(['coverage'], { root, cwd: repo });
  assert.equal(lenient.code, 0, lenient.err);
  assert.match(lenient.out, /2 rule\(s\) whose text is the same as when you looked/);
  assert.doesNotMatch(lenient.out, /to look at again/);
  assert.equal(run(['coverage', '--strict'], { root, cwd: repo }).code, 0, 'unchanged rules do not fail --strict');
});

test('refs: lists where each key is used and fails on a key that no longer exists', () => {
  const { root } = fixture({ version: '1.0.0', next: false, retired: ['alpha.old'] });
  const repo = tmp();
  write(repo, 'docs/rules.md', 'We follow alpha.one here.\nAlso read the alpha.md file.\n');
  write(repo, 'src/check.php', '// enforces alpha.two\n');
  let r = run(['refs'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /alpha\.one\n {2}docs\/rules\.md:1/);
  assert.match(r.out, /alpha\.two\n {2}src\/check\.php:1/);
  assert.doesNotMatch(r.out, /alpha\.md/);
  write(repo, 'docs/more.md', 'alpha.gone and alpha.old are referred to.\n');
  r = run(['refs'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /docs\/more\.md:1: "alpha\.gone" is not a rule of the installed version/);
  assert.match(r.err, /"alpha\.old" is a retired rule/);
});

test('refs: skips node_modules and the coverage folder; no references is fine', () => {
  const { root } = released();
  const repo = tmp();
  write(repo, 'node_modules/x/readme.md', 'alpha.gone\n');
  write(repo, 'design-principle-coverage/alpha/alpha.one.md', 'alpha.gone\n');
  const r = run(['refs'], { root, cwd: repo });
  assert.equal(r.code, 0);
  assert.match(r.out, /No rule keys referred to outside design-principle-coverage\//);
});

test('check: the structural checks of the principles themselves', () => {
  assert.equal(run(['check'], { root: released().root }).code, 0);
  const { root, dir } = released();
  fs.rmSync(path.join(dir, 'rules.md'));
  const r = run(['check'], { root });
  assert.equal(r.code, 1);
  assert.match(r.err, /rules\.md is missing/);
});

test('coverage --review: the rules a reviewer focuses on, with their lens', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n'), 'alpha.two': file('checked', 'check: arch-test\n') });
  const r = run(['coverage', '--review'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /alpha\.one {2}\[structure\] {2}looked at 1\.0\.0\n {2}The statement of alpha\.one/);
  assert.doesNotMatch(r.out, /alpha\.two/);
});

test('touches: a change file names rules the to-do and --strict then ask about, and whatsnew shows it', () => {
  const { root, dir } = released();
  write(dir, 'changes/1.1.0/change.md', CHANGE('touches: [alpha.two]\n'));
  write(dir, 'changes/1.1.0/snapshot/README.md', '# Alpha\n');
  write(dir, 'changes/1.1.0/snapshot/rules.md', RULES(['alpha.one', 'alpha.two']));
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n'), 'alpha.two': file('review', 'lens: structure\n') });
  const r = run(['coverage', '--strict'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.out, /1 rule\(s\) to look at again.*\n {2}alpha\.two {2}looked at 1\.0\.0, installed 1\.1\.0 {2}\(named by a change file/);
  assert.doesNotMatch(r.out, /alpha\.one {2}looked/);
  const w = run(['whatsnew', '--major'], { root, cwd: repo });
  assert.match(w.out, /alpha 1\.1\.0 \(minor\).*\n.*\n? *touches: alpha\.two/);
});

test('coverage bump: prints the commands that move unchanged rules forward and changes nothing', () => {
  const { root, dir } = released();
  write(dir, 'changes/1.1.0/change.md', CHANGE());
  write(dir, 'changes/1.1.0/snapshot/README.md', '# Alpha\n');
  write(dir, 'changes/1.1.0/snapshot/rules.md', RULES(['alpha.one', 'alpha.two']));
  write(dir, 'rules.md', fs.readFileSync(path.join(dir, 'rules.md'), 'utf8').replace('The statement of alpha.one in a full sentence.', 'A stricter statement of alpha.one in a full sentence.'));
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n'), 'alpha.two': file('review', 'lens: structure\n') });
  const before = fs.readFileSync(path.join(repo, 'design-principle-coverage/alpha/alpha.two.md'), 'utf8');
  const r = run(['coverage', 'bump'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /^sed -i 's\/\^version: \.\*\/version: 1\.1\.0\/' 'design-principle-coverage\/alpha\/alpha\.two\.md'$/m);
  assert.doesNotMatch(r.out, /alpha\.one/);
  assert.match(r.err, /1 file\(s\) whose rule asks nothing new to move forward; nothing was changed.*1 rule\(s\) still to look at/);
  assert.equal(fs.readFileSync(path.join(repo, 'design-principle-coverage/alpha/alpha.two.md'), 'utf8'), before);
});

test('coverage bump: nothing to move prints no command; a missing coverage folder fails', () => {
  const { root } = released();
  const repo = tmp();
  coverage(repo, { 'alpha.one': file('review', 'lens: structure\n'), 'alpha.two': file('review', 'lens: structure\n') });
  let r = run(['coverage', 'bump'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.equal(r.out, '');
  assert.match(r.err, /0 file\(s\) whose rule asks nothing new/);
  r = run(['coverage', 'bump'], { root, cwd: tmp() });
  assert.equal(r.code, 1);
  assert.match(r.err, /does not exist/);
});

test('lens: supplies the words of each rule a point cites; an unknown or retired key fails', () => {
  const { root } = fixture({ version: '1.0.0', next: false, retired: ['alpha.old'] });
  const repo = tmp();
  write(repo, 'lenses/structure.md', '# S\n\n- **DM1.** `alpha.one`: look at the modules folder.\n2. Prose only, no key.\n');
  write(repo, 'design-principle-coverage/sources.json', JSON.stringify({ lenses: { structure: { files: { checklist: 'lenses/structure.md' } } } }));
  let r = run(['lens', 'structure'], { root, cwd: repo });
  assert.equal(r.code, 0, r.err);
  assert.match(r.out, /- \*\*DM1\.\*\* `alpha\.one`: look at the modules folder\.\n {6}> The statement of alpha\.one in a full sentence\./);
  assert.equal(run(['lens', 'lenses/structure.md'], { root, cwd: repo }).code, 0);
  write(repo, 'lenses/structure.md', '- **DM1.** `alpha.gone`: x\n- **DM2.** `alpha.old`: y\n');
  r = run(['lens', 'structure'], { root, cwd: repo });
  assert.equal(r.code, 1);
  assert.match(r.err, /"alpha\.gone" is cited by a lens point and is not a rule/);
  assert.match(r.out, /retired: remove this point/);
  assert.equal(run(['lens'], { root, cwd: repo }).code, 2);
});
