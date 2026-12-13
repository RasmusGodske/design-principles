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
  fs.rmSync(path.join(root, 'skills/design-principles/alpha/changes/next'), { recursive: true });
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
  write(root, 'skills/design-principles/alpha/changes/1.0.0/change.md', CHANGE('bump: patch\n'));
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
