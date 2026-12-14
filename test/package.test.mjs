import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { tmp } from './helpers.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('package.json ships the CLI and a bin, so npx works from the published package', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.bin['design-principles'], 'cli/bin.mjs');
  assert.ok(pkg.files.includes('cli') && pkg.files.includes('skills') && pkg.files.includes('principles'));
  assert.equal(pkg.repository.url, 'git+https://github.com/RasmusGodske/design-principles.git');
  assert.equal(pkg.name, '@rasmusgodske/design-principles');
});

test('the packed package runs: npm pack, unpack, run the CLI as a user would', () => {
  const dir = tmp();
  const tarball = execFileSync('npm', ['pack', '--pack-destination', dir, '--silent'], { cwd: root, encoding: 'utf8' }).trim().split('\n').at(-1);
  execFileSync('tar', ['-xzf', path.join(dir, tarball), '-C', dir]);
  const packed = path.join(dir, 'package');
  assert.ok(fs.existsSync(path.join(packed, 'cli/bin.mjs')));
  assert.ok(fs.existsSync(path.join(packed, 'skills/design-principles/SKILL.md')));
  assert.ok(fs.existsSync(path.join(packed, 'principles/README.md')));
  assert.ok(!fs.existsSync(path.join(packed, 'scripts')), 'repository tooling is not shipped');
  const version = spawnSync(process.execPath, [path.join(packed, 'cli/bin.mjs'), '--version'], { encoding: 'utf8' });
  assert.equal(version.status, 0);
  assert.equal(version.stdout.trim(), JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version);
  const list = spawnSync(process.execPath, [path.join(packed, 'cli/bin.mjs'), 'list'], { cwd: dir, encoding: 'utf8' });
  assert.equal(list.status, 0, list.stderr);
  assert.match(list.stdout, /deep-modules/);
  const bad = spawnSync(process.execPath, [path.join(packed, 'cli/bin.mjs'), 'show', 'deep-modules.no-such-rule'], { cwd: dir, encoding: 'utf8' });
  assert.equal(bad.status, 1);
});
