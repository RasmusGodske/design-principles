import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { apply, plan } from '../scripts/release.mjs';
import { checkStructure } from '../cli/lib/structure.mjs';
import { CHANGE, INDEX, RULES, fixture, write } from './helpers.mjs';

test('a new principle starts at 1.0.0 and the package takes a minor bump', () => {
  const { root } = fixture();
  const result = plan(root);
  assert.equal(result.principles[0].to, '1.0.0');
  assert.equal(result.next, '1.1.0');
  assert.deepEqual(result.errors, []);
});

test('a new key is a minor bump of the principle', () => {
  const { root, dir } = fixture({ version: '1.0.0', next: true });
  write(dir, 'rules.md', RULES(['alpha.one', 'alpha.two', 'alpha.three']));
  const result = plan(root);
  assert.equal(result.principles[0].to, '1.1.0');
  assert.equal(result.next, '1.1.0');
});

test('a retired key is a major bump, for the principle and the package', () => {
  const { root, dir } = fixture({ version: '1.2.3', next: true });
  write(dir, 'rules.md', RULES(['alpha.two'], ['alpha.one']));
  const result = plan(root);
  assert.equal(result.principles[0].to, '2.0.0');
  assert.equal(result.next, '2.0.0');
});

test('a text-only change must propose patch or major, and nothing lower than the keys require', () => {
  const { root, dir } = fixture({ version: '1.0.0', next: true });
  assert.match(plan(root).errors.join('\n'), /must propose `bump: patch` or `bump: major`/);
  write(dir, 'changes/next/change.md', CHANGE('bump: patch\n'));
  assert.deepEqual(plan(root).errors, []);
  assert.equal(plan(root).principles[0].to, '1.0.1');
  write(dir, 'rules.md', RULES(['alpha.two'], ['alpha.one']));
  assert.match(plan(root).errors.join('\n'), /keys require a major bump; the change file proposes patch/);
});

test('with no principle changed, a change to the command line tool alone is a patch', () => {
  const { root } = fixture({ version: '1.0.0', next: false });
  assert.equal(plan(root).next, null);
  assert.equal(plan(root, { cliChanged: true }).next, '1.0.1');
});

test('apply writes the version folder, the snapshot, the manifest and both versions, and leaves a valid tree', () => {
  const { root, dir } = fixture();
  const result = apply(root);
  assert.equal(result.next, '1.1.0');
  assert.ok(fs.existsSync(path.join(dir, 'changes/1.0.0/change.md')));
  assert.ok(fs.existsSync(path.join(dir, 'changes/1.0.0/snapshot/rules.md')));
  assert.ok(!fs.existsSync(path.join(dir, 'changes/1.0.0/snapshot/changes')));
  assert.ok(!fs.existsSync(path.join(dir, 'changes/next')));
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root, 'principles.json'), 'utf8')), { version: '1.1.0', principles: { alpha: '1.0.0' }, changed: [{ name: 'alpha', from: null, to: '1.0.0', description: 'Initial keyed version.' }] });
  assert.equal(JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version, '1.1.0');
  assert.equal(JSON.parse(fs.readFileSync(path.join(root, '.claude-plugin/plugin.json'), 'utf8')).version, '1.1.0');
  assert.deepEqual(checkStructure(root), []);
});

test('a second release snapshots the new root and keeps the first snapshot', () => {
  const { root, dir } = fixture();
  apply(root);
  write(dir, 'README.md', '# Alpha\n\nA clearer principle.\n');
  write(dir, 'changes/next/change.md', CHANGE('bump: patch\n'));
  const result = apply(root);
  assert.equal(result.principles[0].to, '1.0.1');
  assert.match(fs.readFileSync(path.join(dir, 'changes/1.0.0/snapshot/README.md'), 'utf8'), /^# Alpha\n\nThe principle/);
  assert.match(fs.readFileSync(path.join(dir, 'changes/1.0.1/snapshot/README.md'), 'utf8'), /clearer/);
  assert.deepEqual(checkStructure(root), []);
});
