import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { buildSkill, checkSkill, relativeLinks } from '../scripts/build-skill.mjs';
import { fixture, tmp, write } from './helpers.mjs';

const SKILL = '---\nname: design-principles\ndescription: When to load the principles.\n---\n\nRead [the principles](../../principles/README.md).\n';

function repo() {
  const { root } = fixture({ version: '1.0.0', next: false });
  write(root, 'skills/design-principles/SKILL.md', SKILL);
  write(root, 'principles/README.md', '# Principles\n\n[Alpha](./alpha/README.md)\n');
  return root;
}
const names = (zip) => execFileSync('unzip', ['-Z1', zip], { encoding: 'utf8' }).split('\n').filter(Boolean);

test('the skill is a zip with SKILL.md at the top, the principles beside it, and the links rewritten', () => {
  const root = repo();
  const zip = buildSkill(root, path.join(tmp(), 'design-principles.skill'));
  const entries = names(zip);
  assert.ok(entries.includes('SKILL.md'));
  assert.ok(entries.includes('principles/README.md'));
  assert.ok(entries.includes('principles/alpha/rules.md'));
  assert.ok(!entries.some((e) => e.includes('/snapshot/')), 'a frozen snapshot is history, not a reference');
  const text = execFileSync('unzip', ['-p', zip, 'SKILL.md'], { encoding: 'utf8' });
  assert.match(text, /\]\(principles\/README\.md\)/);
  assert.deepEqual(checkSkill(zip), []);
});

test('the check refuses a link that does not resolve, one that leaves the skill, a zip with SKILL.md in a folder, and a file that is no zip', () => {
  const root = repo();
  write(root, 'principles/alpha/README.md', '# Alpha\n\n[gone](./missing.md) [out](../../../README.md) [site](https://example.com/a.md) [anchor](#x)\n\n```\n[code](./not-checked.md)\n```\n');
  const problems = checkSkill(buildSkill(root, path.join(tmp(), 'a.skill'))).join('\n');
  assert.match(problems, /principles\/alpha\/README\.md: ".\/missing\.md" does not resolve/);
  assert.match(problems, /"\.\.\/\.\.\/\.\.\/README\.md" leaves the skill/);
  assert.doesNotMatch(problems, /example\.com|not-checked|#x/);
  const nested = tmp();
  write(nested, 'folder/SKILL.md', SKILL);
  const zip = path.join(tmp(), 'n.skill');
  execFileSync('zip', ['-q', '-r', zip, 'folder'], { cwd: nested });
  assert.match(checkSkill(zip).join('\n'), /SKILL\.md is not at the top level/);
  const notZip = path.join(tmp(), 'x.skill');
  fs.writeFileSync(notZip, 'no');
  assert.match(checkSkill(notZip).join('\n'), /does not open as a zip/);
});

test('relativeLinks skips URLs, anchors and code fences', () => {
  assert.deepEqual(relativeLinks('[a](./a.md#s) [b](https://x.y/z) [c](#top)\n```\n[d](d.md)\n```\n[e](../e.md)'), ['./a.md', '../e.md']);
});

test('the real repository builds a good skill', () => {
  const zip = buildSkill(path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), path.join(tmp(), 'real.skill'));
  assert.deepEqual(checkSkill(zip), []);
});
