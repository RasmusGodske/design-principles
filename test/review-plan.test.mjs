import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { brief, globToRegExp, plan, reviewedFiles } from '../scripts/review-plan.mjs';
import { tmp, write } from './helpers.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('globs: ** crosses folders, * does not', () => {
  assert.ok(globToRegExp('principles/**').test('principles/a/b/c.md'));
  assert.ok(globToRegExp('principles/*/rules.md').test('principles/deep-modules/rules.md'));
  assert.ok(!globToRegExp('principles/*/rules.md').test('principles/a/b/rules.md'));
  assert.ok(globToRegExp('**').test('anything/at/all.md'));
});

test('this repository: a change to rules.md starts the rule-keys lens, the agnostic lens and the scope lens', () => {
  const result = plan(repoRoot, ['principles/code/deep-modules/rules.md']);
  const names = result.applies.map((a) => path.basename(a.lens));
  assert.deepEqual(names, ['agnostic-text.md', 'correctness-and-scope.md', 'rule-keys.md', 'versions.md', 'writing-guide.md']);
});

test('this repository: a change to the CLI starts only tooling and scope', () => {
  const result = plan(repoRoot, ['cli/bin.mjs']);
  assert.deepEqual(result.applies.map((a) => path.basename(a.lens)), ['correctness-and-scope.md', 'tooling.md']);
});

test('the same files give the same plan and the brief carries the applicable lenses only', () => {
  const a = plan(repoRoot, ['cli/bin.mjs']);
  const b = plan(repoRoot, ['cli/bin.mjs']);
  assert.deepEqual(a.applies, b.applies);
  const text = brief(a);
  assert.match(text, /lens file="review\/lenses\/tooling\.md"/);
  assert.doesNotMatch(text, /lens file="review\/lenses\/rule-keys\.md"/);
  assert.match(text, /VERDICT: GOOD-TO-GO/);
});

test('every lens has triggers and numbered points', () => {
  for (const lens of plan(repoRoot, []).lenses) {
    assert.ok(lens.triggers.length > 0, `${lens.file} has triggers`);
    assert.match(lens.body, /^1\. /m, `${lens.file} has numbered points`);
  }
});

test('the script runs: plan against a base, writes the brief and the diff', () => {
  const dir = tmp();
  const run = (...args) => spawnSync('git', args, { cwd: dir, encoding: 'utf8' });
  run('init', '-q', '-b', 'main');
  run('config', 'user.email', 't@t');
  run('config', 'user.name', 't');
  write(dir, 'review/lenses/one.md', '---\ntitle: One\ntriggers:\n  - src/**\n---\n\n# One\n\n1. A point.\n');
  write(dir, 'src/a.txt', 'a\n');
  run('add', '-A');
  run('commit', '-q', '-m', 'base');
  run('checkout', '-q', '-b', 'topic');
  write(dir, 'src/a.txt', 'b\n');
  run('commit', '-aqm', 'change');
  fs.mkdirSync(path.join(dir, 'scripts'));
  fs.copyFileSync(path.join(repoRoot, 'scripts/review-plan.mjs'), path.join(dir, 'scripts/review-plan.mjs'));
  fs.cpSync(path.join(repoRoot, 'cli'), path.join(dir, 'cli'), { recursive: true });
  const r = spawnSync(process.execPath, ['scripts/review-plan.mjs', '--base', 'main'], { cwd: dir, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(fs.readFileSync(path.join(dir, '.review/diff.patch'), 'utf8'), /\+b/);
  assert.match(fs.readFileSync(path.join(dir, '.review/brief.md'), 'utf8'), /lens file="review\/lenses\/one\.md"/);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, '.review/plan.json'), 'utf8')).applies.length, 1);
});

test('reviewedFiles leaves out files that only moved and frozen snapshots, and keeps an edited move', () => {
  const status = ['R100\tprinciples/a/rules.md\tprinciples/code/a/changes/1.0.1/snapshot/rules.md', 'A\tprinciples/code/a/rules.md', 'A\tprinciples/code/a/README.md', 'R97\tprinciples/b/README.md\tprinciples/ux/b/README.md', 'M\tcli/bin.mjs', 'D\tprinciples/c/old.md'].join('\n');
  const moved = (file) => file === 'principles/code/a/rules.md';
  assert.deepEqual(reviewedFiles(status, moved), ['principles/code/a/README.md', 'principles/ux/b/README.md', 'cli/bin.mjs', 'principles/c/old.md']);
});
