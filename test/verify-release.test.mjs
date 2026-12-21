import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { apply } from '../scripts/release.mjs';
import { verifyRelease } from '../scripts/verify-release.mjs';
import { CHANGE, RULES, INDEX, fixture, write } from './helpers.mjs';

const git = (root, ...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: root, encoding: 'utf8' });

/** A released repository on `main`, then a branch `work` where the principle gets a new key. */
function repo() {
  const { root, dir } = fixture({ version: '1.0.0', next: false, pkgVersion: '1.0.0' });
  write(root, 'principles.json', JSON.stringify({ version: '1.0.0', principles: { alpha: '1.0.0' } }));
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'add', '-A');
  git(root, 'commit', '-qm', 'base');
  git(root, 'checkout', '-qb', 'work');
  write(dir, 'rules.md', RULES(['alpha.one', 'alpha.two', 'alpha.three']));
  write(dir, 'enforcement/index.md', INDEX([], [], ['alpha.one', 'alpha.two', 'alpha.three']));
  write(dir, 'changes/next/change.md', CHANGE());
  return { root, dir };
}
const commit = (root) => {
  git(root, 'add', '-A');
  git(root, 'commit', '-qm', 'work');
};

test('a pull request that ran the release passes', () => {
  const { root } = repo();
  apply(root, { baseVersion: '1.0.0' });
  commit(root);
  assert.deepEqual(verifyRelease(root, 'main'), []);
});

test('a changed principle without the release is refused, with the command to run', () => {
  const { root } = repo();
  fs.rmSync(path.join(root, 'principles/code/alpha/changes/next'), { recursive: true });
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /still 1\.0\.0.*release:apply/);
});

test('changes/next left in the tree is refused', () => {
  const { root } = repo();
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /changes\/next is still there/);
});

test('a version lower than the keys require is refused', () => {
  const { root, dir } = repo();
  apply(root, { baseVersion: '1.0.0' });
  fs.renameSync(path.join(dir, 'changes/1.1.0'), path.join(dir, 'changes/1.0.1'));
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /the version is 1\.0\.1, but the keys and the change file make it 1\.1\.0/);
});

test('the package, plugin and manifest must carry the bump', () => {
  const { root } = repo();
  apply(root, { baseVersion: '1.0.0' });
  const pkg = path.join(root, 'package.json');
  fs.writeFileSync(pkg, JSON.stringify({ ...JSON.parse(fs.readFileSync(pkg, 'utf8')), version: '1.0.0' }));
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /package\.json: the version is 1\.0\.0, but this change makes the package 1\.1\.0/);
});

test('a released version folder cannot be edited', () => {
  const { root, dir } = repo();
  apply(root, { baseVersion: '1.0.0' });
  write(dir, 'changes/1.0.0/change.md', CHANGE('bump: patch\n'));
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /released version 1\.0\.0 is frozen/);
});

test('a change to the command line tool alone is a patch of the package', () => {
  const { root } = fixture({ version: '1.0.0', next: false, pkgVersion: '1.0.0' });
  write(root, 'principles.json', JSON.stringify({ version: '1.0.0', principles: { alpha: '1.0.0' } }));
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'add', '-A');
  git(root, 'commit', '-qm', 'base');
  git(root, 'checkout', '-qb', 'work');
  write(root, 'cli/bin.mjs', '// changed\n');
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /make the package 1\.0\.1|makes the package 1\.0\.1/);
  apply(root, { cliChanged: true, baseVersion: '1.0.0' });
  fs.writeFileSync(path.join(root, 'principles.json'), JSON.stringify({ version: '1.0.1', principles: { alpha: '1.0.0' } }));
  commit(root);
  assert.deepEqual(verifyRelease(root, 'main'), []);
});

const run = (root, script, ...args) => {
  try {
    return { status: 0, out: execFileSync('node', [path.resolve('scripts', script), ...args], { cwd: root, env: { ...process.env, DESIGN_PRINCIPLES_ROOT: root }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) };
  } catch (error) {
    return { status: error.status, out: `${error.stdout}${error.stderr}` };
  }
};

test('verify-release run as a process: exit 0 and OK, exit 1 and VERSIONS, exit 1 for a base that is not there', () => {
  const { root } = repo();
  apply(root, { baseVersion: '1.0.0' });
  commit(root);
  let r = run(root, 'verify-release.mjs', '--base', 'main');
  assert.equal(r.status, 0);
  assert.match(r.out, /^OK: the versions are the ones the keys require/);
  r = run(root, 'verify-release.mjs', '--base', 'nowhere');
  assert.equal(r.status, 1);
  assert.match(r.out, /Could not compare with nowhere/);
  write(root, 'principles/code/alpha/changes/1.0.0/change.md', CHANGE('bump: patch\n'));
  commit(root);
  r = run(root, 'verify-release.mjs', '--base', 'main');
  assert.equal(r.status, 1);
  assert.match(r.out, /^VERSIONS: /);
});

test('a pull request that changes nothing versioned passes and leaves every version alone', () => {
  const { root } = fixture({ version: '1.0.0', next: false, pkgVersion: '1.0.0' });
  write(root, 'principles.json', JSON.stringify({ version: '1.0.0', principles: { alpha: '1.0.0' } }));
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'add', '-A');
  git(root, 'commit', '-qm', 'base');
  git(root, 'checkout', '-qb', 'work');
  write(root, 'docs/note.md', 'Something unshipped.\n');
  commit(root);
  assert.deepEqual(verifyRelease(root, 'main'), []);
});

test('release.mjs apply (a process) passes verify-release for a command line tool change, and notes prints the release notes', () => {
  const { root } = fixture({ version: '1.0.0', next: false, pkgVersion: '1.0.0' });
  write(root, 'principles.json', JSON.stringify({ version: '1.0.0', principles: { alpha: '1.0.0' } }));
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'add', '-A');
  git(root, 'commit', '-qm', 'base');
  git(root, 'checkout', '-qb', 'work');
  write(root, 'cli/bin.mjs', '// changed\n');
  commit(root);
  assert.equal(run(root, 'release.mjs', 'apply', '--base', 'main').status, 0);
  commit(root);
  assert.equal(run(root, 'verify-release.mjs', '--base', 'main').status, 0);
  const notes = run(root, 'release.mjs', 'notes');
  assert.equal(notes.status, 0);
  assert.match(notes.out, /Design principles 1\.0\.1/);
  assert.match(notes.out, /no principle changed/);
});

test('release.mjs notes lists what a release changed', () => {
  const { root } = repo();
  assert.equal(run(root, 'release.mjs', 'apply', '--base', 'main').status, 0);
  const notes = run(root, 'release.mjs', 'notes');
  assert.equal(notes.status, 0);
  assert.match(notes.out, /\*\*alpha\*\* 1\.0\.0 → 1\.1\.0: Initial keyed version\./);
});

const baseRepo = (principlesAt = 'principles') => {
  const { root } = fixture({ version: '1.0.0', next: false, pkgVersion: '1.0.0' });
  write(root, 'principles.json', JSON.stringify({ version: '1.0.0', principles: { alpha: '1.0.0' } }));
  if (principlesAt !== 'principles') {
    // The layout before the families: the principle sits directly in the folder.
    fs.mkdirSync(path.join(root, principlesAt), { recursive: true });
    fs.renameSync(path.join(root, 'principles/code/alpha'), path.join(root, principlesAt, 'alpha'));
    fs.rmSync(path.join(root, 'principles'), { recursive: true });
  }
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'add', '-A');
  git(root, 'commit', '-qm', 'base');
  git(root, 'checkout', '-qb', 'work');
  return root;
};
/** Move the principle from the folder it sat in (before the families) into principles/code/. */
const intoFamily = (root, from) => {
  fs.mkdirSync(path.join(root, 'principles/code'), { recursive: true });
  fs.renameSync(path.join(root, from, 'alpha'), path.join(root, 'principles/code/alpha'));
  write(root, 'principles/code/README.md', '# Code\n');
};
const PACKAGE_CHANGE = (bump) => CHANGE(`bump: ${bump}\n`).replace('Initial keyed version.', 'The principles moved to principles/.');

test('principles that only moved folder change no principle: the package change file alone makes a major, and nothing else is asked', () => {
  const root = baseRepo('skills/design-principles');
  intoFamily(root, 'skills/design-principles');
  write(root, 'skills/design-principles/SKILL.md', '# entry\n');
  write(root, 'changes/next/change.md', PACKAGE_CHANGE('major'));
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /changes\/next is still there/);
  const result = apply(root, { baseVersion: '1.0.0' });
  assert.equal(result.next, '2.0.0');
  assert.deepEqual(result.principles, []);
  commit(root);
  assert.deepEqual(verifyRelease(root, 'main'), []);
  assert.ok(fs.existsSync(path.join(root, 'changes/2.0.0/change.md')));
  assert.match(JSON.parse(fs.readFileSync(path.join(root, 'principles.json'), 'utf8')).package, /moved to principles/);
});

test('a moved principle with an edited file is a changed principle', () => {
  const root = baseRepo('skills/design-principles');
  intoFamily(root, 'skills/design-principles');
  write(root, 'principles/code/alpha/README.md', '# Alpha\n\nChanged text.\n');
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /alpha: the principle changed but its version is still 1\.0\.0/);
});

test('a package change file for the wrong version, a missing bump, or an edited released one is refused', () => {
  const root = baseRepo();
  write(root, 'cli/bin.mjs', '// changed\n');
  write(root, 'changes/3.0.0/change.md', PACKAGE_CHANGE('major'));
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /changes\/3\.0\.0\/change\.md: this change makes the package 2\.0\.0, not 3\.0\.0/);
  write(root, 'changes/3.0.0/change.md', CHANGE());
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /`bump` \(patch, minor or major\) says how much the package changes/);
});

test('the index beside the principle folders is shipped: editing it needs a patch release, editing a principle needs that principle\'s own', () => {
  const root = baseRepo();
  write(root, 'principles/README.md', '# Index\n');
  commit(root);
  assert.match(verifyRelease(root, 'main').join('\n'), /package\.json: the version is 1\.0\.0, but this change makes the package 1\.0\.1/);
  assert.equal(run(root, 'release.mjs', 'apply', '--base', 'main').status, 0);
  commit(root);
  assert.deepEqual(verifyRelease(root, 'main'), []);
});

test('a principle that only moved into a family, from principles/<name>, changes no principle', () => {
  const root = baseRepo('principles');
  fs.renameSync(path.join(root, 'principles/code/alpha'), path.join(root, 'principles/alpha'));
  fs.rmSync(path.join(root, 'principles/code'), { recursive: true });
  git(root, 'add', '-A');
  git(root, 'commit', '-qm', 'flat base');
  git(root, 'checkout', '-q', 'main');
  git(root, 'reset', '-q', '--hard', 'work');
  git(root, 'checkout', '-q', 'work');
  intoFamily(root, 'principles');
  write(root, 'changes/next/change.md', PACKAGE_CHANGE('minor'));
  commit(root);
  assert.equal(run(root, 'release.mjs', 'apply', '--base', 'main').status, 0);
  commit(root);
  assert.deepEqual(verifyRelease(root, 'main'), []);
});

test('a principle that moved from one family to another changes no principle', () => {
  const root = baseRepo();
  write(root, 'principles/ux/README.md', '# Ux\n');
  fs.renameSync(path.join(root, 'principles/code/alpha'), path.join(root, 'principles/ux/alpha'));
  commit(root);
  assert.deepEqual(verifyRelease(root, 'main').filter((e) => !/package|plugin/.test(e)), []);
});
