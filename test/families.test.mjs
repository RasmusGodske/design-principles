import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkStructure } from '../cli/lib/structure.mjs';
import { adoptedFamilies, checkCoverage } from '../cli/lib/coverage.mjs';
import { CHANGE, INDEX, RULES, fixture, tmp, write } from './helpers.mjs';

const bin = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../cli/bin.mjs');
const run = (args, { cwd, root }) => {
  const r = spawnSync(process.execPath, [bin, ...args], { cwd, encoding: 'utf8', env: { ...process.env, DESIGN_PRINCIPLES_ROOT: root } });
  return { code: r.status, out: r.stdout, err: r.stderr };
};

/** A package with `alpha` in code (released) and `beta` in ux (released). */
function twoFamilies() {
  const { root } = fixture({ version: '1.0.0', next: false });
  const dir = 'principles/ux/beta';
  write(root, 'principles/ux/README.md', '# Ux\n');
  write(root, `${dir}/README.md`, '# Beta\n');
  write(root, `${dir}/rules.md`, RULES(['beta.one']));
  write(root, `${dir}/enforcement/index.md`, INDEX([], [], ['beta.one']));
  write(root, `${dir}/changes/1.0.0/change.md`, CHANGE());
  write(root, `${dir}/changes/1.0.0/snapshot/README.md`, '# Beta\n');
  write(root, `${dir}/changes/1.0.0/snapshot/rules.md`, RULES(['beta.one']));
  write(root, `${dir}/changes/1.0.0/snapshot/enforcement/index.md`, INDEX([], [], ['beta.one']));
  return root;
}
const ok = (status = 'not-yet') => `---\nstatus: ${status}\nversion: 1.0.0\n---\n\nNot looked at, because this repository has not got to it yet.\n`;
function repo(files, sources = {}) {
  const r = tmp();
  write(r, 'design-principle-coverage/sources.json', JSON.stringify({ checks: {}, lenses: {}, claude_rules: {}, ...sources }));
  for (const f of files) write(r, `design-principle-coverage/${f.split('.')[0]}/${f}.md`, ok());
  return r;
}

test('a repository that says nothing adopts code, ux and shared: every rule asks for a file', () => {
  const root = twoFamilies();
  assert.deepEqual(adoptedFamilies(repo([])).families, ['code', 'ux', 'shared']);
  const { errors } = checkCoverage(root, repo(['alpha.one', 'alpha.two']));
  assert.match(errors.join('\n'), /beta\/beta\.one\.md: missing/);
  assert.deepEqual(checkCoverage(root, repo(['alpha.one', 'alpha.two', 'beta.one'])).errors, []);
});

test('a repository with code and shared only is not asked about the ux rules, and its ux files are left alone with a warning', () => {
  const root = twoFamilies();
  const code = { families: ['code', 'shared'] };
  assert.deepEqual(checkCoverage(root, repo(['alpha.one', 'alpha.two'], code)).errors, []);
  const { errors, warnings } = checkCoverage(root, repo(['alpha.one', 'alpha.two', 'beta.one'], code));
  assert.deepEqual(errors, []);
  assert.match(warnings.join('\n'), /does not adopt are not checked: beta\//);
});

test('shared is always adopted; a name that is not a family, or not a list, fails', () => {
  assert.deepEqual(adoptedFamilies(repo([], { families: ['ux'] })).families, ['ux', 'shared']);
  assert.match(adoptedFamilies(repo([], { families: ['code', 'ops'] })).problems.join(), /"ops", which is not a family/);
  assert.match(adoptedFamilies(repo([], { families: 'code' })).problems.join(), /a list of family names/);
  const root = twoFamilies();
  assert.match(checkCoverage(root, repo(['alpha.one', 'alpha.two'], { families: ['ops'] })).errors.join('\n'), /sources\.json: `families` names "ops"/);
});

test('coverage init writes files for the adopted families only, and names them in the sources.json it creates', () => {
  const root = twoFamilies();
  const cwd = tmp();
  const r = run(['coverage', 'init', '--families', 'code,shared'], { cwd, root });
  assert.equal(r.code, 0, r.err);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(cwd, 'design-principle-coverage/sources.json'), 'utf8')).families, ['code', 'shared']);
  assert.ok(fs.existsSync(path.join(cwd, 'design-principle-coverage/alpha/alpha.one.md')));
  assert.ok(!fs.existsSync(path.join(cwd, 'design-principle-coverage/beta')));
  const plain = tmp();
  run(['coverage', 'init'], { cwd: plain, root });
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(plain, 'design-principle-coverage/sources.json'), 'utf8')).families, ['code', 'ux', 'shared']);
  assert.ok(fs.existsSync(path.join(plain, 'design-principle-coverage/beta/beta.one.md')));
  assert.equal(run(['coverage', 'init', '--families', 'nope'], { cwd: tmp(), root }).code, 2);
  assert.equal(run(['coverage', 'init', '--families'], { cwd: tmp(), root }).code, 2);
  const existing = run(['coverage', 'init', '--families', 'code'], { cwd: plain, root });
  assert.match(existing.err, /sources\.json exists, so --families is ignored/);
});

test('show names the family of a principle', () => {
  const root = twoFamilies();
  assert.match(run(['show', 'beta.one'], { cwd: tmp(), root }).out, /principle: beta 1\.0\.0 \(ux\)/);
});

test('structure: a principle outside a family, a family without an index, and one name in two families are refused', () => {
  const root = twoFamilies();
  assert.deepEqual(checkStructure(root), []);
  write(root, 'principles/loose/README.md', '# Loose\n');
  assert.match(checkStructure(root).join('\n'), /principles\/loose: a folder under principles\/ is a family/);
  fs.rmSync(path.join(root, 'principles/loose'), { recursive: true });
  fs.rmSync(path.join(root, 'principles/ux/README.md'));
  assert.match(checkStructure(root).join('\n'), /principles\/ux: README\.md is missing \(the family index/);
  write(root, 'principles/ux/README.md', '# Ux\n');
  fs.cpSync(path.join(root, 'principles/ux/beta'), path.join(root, 'principles/shared/beta'), { recursive: true });
  write(root, 'principles/shared/README.md', '# Shared\n');
  assert.match(checkStructure(root).join('\n'), /a principle name is used in two families/);
});

test('whatsnew and coverage --review list the adopted families only', () => {
  const root = twoFamilies();
  const cwd = repo([], { families: ['code', 'shared'], lenses: { l: { files: { checklist: 'l.md' } } } });
  write(cwd, 'l.md', '# lens');
  const news = run(['whatsnew'], { cwd, root }).out;
  assert.match(news, /alpha 1\.0\.0/);
  assert.doesNotMatch(news, /beta 1\.0\.0/);
  const review = `---\nstatus: review\nlens: l\nversion: 1.0.0\n---\n\nA reviewer reads it.\n`;
  write(cwd, 'design-principle-coverage/alpha/alpha.one.md', review);
  write(cwd, 'design-principle-coverage/beta/beta.one.md', review);
  const listed = run(['coverage', '--review'], { cwd, root }).out;
  assert.match(listed, /alpha\.one/);
  assert.doesNotMatch(listed, /beta\.one/);
  const all = repo([], { families: ['code', 'ux', 'shared'] });
  write(all, 'design-principle-coverage/beta/beta.one.md', review);
  write(all, 'design-principle-coverage/sources.json', JSON.stringify({ families: ['code', 'ux'], lenses: { l: { files: { checklist: 'l.md' } } } }));
  write(all, 'l.md', '# lens');
  assert.match(run(['coverage', '--review'], { cwd: all, root }).out, /beta\.one/);
});
