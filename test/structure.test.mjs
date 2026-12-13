import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { checkStructure } from '../cli/lib/structure.mjs';
import { fixture, write, RULES, INDEX } from './helpers.mjs';

const problems = (root, opts) => checkStructure(root, opts);

test('a new principle with keyed rules, enforcement and a next change passes', () => {
  const { root } = fixture();
  assert.deepEqual(problems(root), []);
});

test('a key must be prefixed with the principle and used once', () => {
  const { root, dir } = fixture({ keys: ['beta.one', 'alpha.two', 'alpha.two'] });
  write(dir, 'enforcement/index.md', INDEX([], [], ['alpha.two']));
  const found = problems(root).join('\n');
  assert.match(found, /"beta.one" must be prefixed with "alpha."/);
  assert.match(found, /"alpha.two" is used twice/);
});

test('every live rule is sorted into enforcement, once', () => {
  const { root, dir } = fixture({ keys: ['alpha.one', 'alpha.two'] });
  write(dir, 'enforcement/index.md', INDEX([], [], ['alpha.one']));
  assert.match(problems(root).join('\n'), /"alpha.two" is not sorted/);
});

test('a mechanical or review rule needs its folder with a README', () => {
  const { root, dir } = fixture();
  write(dir, 'enforcement/index.md', INDEX(['alpha.one'], [], ['alpha.two']));
  assert.match(problems(root).join('\n'), /enforcement\/alpha.one: README.md is missing/);
  write(dir, 'enforcement/alpha.one/README.md', '# one\n');
  assert.deepEqual(problems(root), []);
});

test('a change file needs a one-line description and the four sections', () => {
  const { root, dir } = fixture();
  write(dir, 'changes/next/change.md', '---\nbump: patch\n---\n\n## What changed\n');
  const found = problems(root).join('\n');
  assert.match(found, /one-line `description`/);
  assert.match(found, /missing section "## Why"/);
});

test('the root must equal the newest snapshot when nothing is next', () => {
  const { root, dir } = fixture({ version: '1.0.0', next: false });
  assert.deepEqual(problems(root), []);
  fs.appendFileSync(path.join(dir, 'README.md'), 'an edit\n');
  assert.match(problems(root).join('\n'), /root differs from the newest snapshot \(1.0.0\): README.md differs/);
});

test('a changed principle must carry changes/next', () => {
  const { root } = fixture({ version: '1.0.0', next: false });
  assert.match(problems(root, { changed: ['alpha'] }).join('\n'), /carries no changes\/next\/change.md/);
});

test('a released key is never dropped or revived', () => {
  const { root, dir } = fixture({ version: '1.0.0', next: true });
  write(dir, 'rules.md', RULES(['alpha.two']));
  write(dir, 'enforcement/index.md', INDEX([], [], ['alpha.two']));
  assert.match(problems(root).join('\n'), /"alpha.one" was released and is gone/);
  write(dir, 'rules.md', RULES(['alpha.two'], ['alpha.one']));
  assert.deepEqual(problems(root), []);
});

test('the prose never uses a key', () => {
  const { root, dir } = fixture();
  fs.appendFileSync(path.join(dir, 'README.md'), 'See alpha.one for this.\nAnd alpha.md is a file.\n');
  const found = problems(root).join('\n');
  assert.match(found, /"alpha.one" looks like a rule key/);
  assert.ok(!found.includes("\"alpha.md\""));
});

test('the plugin and the package carry one version', () => {
  const { root } = fixture();
  write(root, '.claude-plugin/plugin.json', JSON.stringify({ version: '9.9.9' }));
  assert.match(problems(root).join('\n'), /plugin version 9.9.9 must equal the package version 1.0.0/);
});
