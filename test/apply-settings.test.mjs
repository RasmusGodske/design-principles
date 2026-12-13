import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmp, write } from './helpers.mjs';

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'apply-settings.sh');

// A `gh` that logs its arguments (and what it is given on stdin) and fails when GH_FAIL is set.
function stub() {
  const dir = tmp();
  const log = path.join(dir, 'calls.log');
  write(dir, 'bin/gh', `#!/bin/sh\necho "$@" >> "${log}"\n[ -n "$GH_FAIL" ] && exit 1\nexit 0\n`);
  fs.chmodSync(path.join(dir, 'bin/gh'), 0o755);
  return { dir, log, env: { ...process.env, PATH: `${path.join(dir, 'bin')}:${process.env.PATH}`, REPO: 'o/r' } };
}
const calls = (log) => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '');

test('the dry run lists the steps and calls nothing', () => {
  const s = stub();
  const r = spawnSync('sh', [script], { env: s.env, encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /AUTO_MERGE/);
  assert.match(r.stdout, /CLAUDE_CODE_OAUTH_TOKEN/);
  assert.equal(calls(s.log), '');
});

test('--apply with an empty answer sets the settings and the variable but no secret', () => {
  const s = stub();
  const r = spawnSync('sh', [script, '--apply'], { env: s.env, encoding: 'utf8', input: '\n' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(calls(s.log), /variable set AUTO_MERGE/);
  assert.doesNotMatch(calls(s.log), /secret set/);
});

test('--apply with a token saves it as CLAUDE_CODE_OAUTH_TOKEN', () => {
  const s = stub();
  const r = spawnSync('sh', [script, '--apply'], { env: s.env, encoding: 'utf8', input: 'abc\n' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(calls(s.log), /secret set CLAUDE_CODE_OAUTH_TOKEN/);
});

test('a failing gh call fails the script', () => {
  const s = stub();
  const r = spawnSync('sh', [script, '--apply'], { env: { ...s.env, GH_FAIL: '1' }, encoding: 'utf8', input: '\n' });
  assert.notEqual(r.status, 0);
});
