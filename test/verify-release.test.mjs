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
