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

// ---- enforcement pages: written, carried by the README, or an honest stub ----
import { checkStackPage } from '../cli/lib/structure.mjs';

const FM = (status) => `---\ntype: lookup-reference\ntitle: t\ndescription: d\nstatus: ${status}\n---\n\n`;
const APPROACH = '### Parse it\n\n**When to pick it.** Always.\n\n**Trade-offs.** Slower.\n\n**Sketch.**\n\n```js\nrun();\n```\n';
const WRITTEN = FM('written') + `# k in Rust\n\n## Approaches\n\n${APPROACH}\n## Pitfalls\n\n- one\n`;
const STUB = FM('not-written-yet') + '# k in Rust\n\n## The idea\n\nLook at it.\n\n## Not written yet\n\nNothing built.\n';

test('a stack page is written, carried by the README, or an honest stub', () => {
  assert.deepEqual(checkStackPage(WRITTEN), { status: 'written', problems: [] });
  assert.deepEqual(checkStackPage(STUB), { status: 'not-written-yet', problems: [] });
  assert.deepEqual(checkStackPage(FM('carried-by-readme') + '# k\n\n## In this stack\n\n- folders\n'), { status: 'carried-by-readme', problems: [] });
  assert.match(checkStackPage('# no frontmatter\n').problems.join(), /`status` is written or carried-by-readme or not-written-yet|status/);
});

test('a written page without approaches, pitfalls, a trade-off, a sketch, or with a long sketch is refused', () => {
  assert.match(checkStackPage(WRITTEN.replace('## Pitfalls', '## Notes')).problems.join('\n'), /"## Pitfalls"/);
  assert.match(checkStackPage(WRITTEN.replace('**Trade-offs.**', 'Costs:')).problems.join('\n'), /approach "Parse it" says \*\*Trade-offs\.\*\*/);
  assert.match(checkStackPage(WRITTEN.replace('**When to pick it.**', 'Use:')).problems.join('\n'), /\*\*When to pick it\.\*\*/);
  assert.match(checkStackPage(WRITTEN.replace(/```js[\s\S]*?```/, 'no code')).problems.join('\n'), /short sketch in a code block/);
  assert.match(checkStackPage(WRITTEN.replace('run();', 'x;\n'.repeat(40))).problems.join('\n'), /at most 30 lines/);
  assert.match(checkStackPage(FM('written') + '# k\n\n## Pitfalls\n\n- x\n').problems.join('\n'), /"## Approaches"/);
});

test('a stub says the idea and that it is not written, and has no code', () => {
  assert.match(checkStackPage(STUB.replace('## Not written yet', '## Later')).problems.join('\n'), /Not written yet/);
  assert.match(checkStackPage(STUB.replace('## The idea', '## Plan')).problems.join('\n'), /The idea/);
  assert.match(checkStackPage(`${STUB}\n\`\`\`js\nx\n\`\`\`\n`).problems.join('\n'), /no code/);
});

test('a rule with a written stack page has the stack-free sections in its README', () => {
  const { root, dir } = fixture();
  write(dir, 'enforcement/index.md', INDEX(['alpha.one'], [], ['alpha.two']));
  write(dir, 'enforcement/alpha.one/README.md', '# one\n\n## What it checks\n\nx\n\n## Why\n\ny\n');
  write(dir, 'enforcement/alpha.one/rust.md', WRITTEN);
  const found = problems(root).join('\n');
  assert.match(found, /alpha\.one\/README\.md: a rule with a written \(or carried\) stack page has "## A breach, and the known exceptions"/);
  assert.match(found, /"## The baseline"/);
  assert.match(found, /"## Proving the check works"/);
  write(dir, 'enforcement/alpha.one/README.md', '# one\n\n## What it checks\n\nx\n\n## Why\n\ny\n\n## A breach, and the known exceptions\n\nz\n\n## The baseline\n\nb\n\n## Proving the check works\n\np\n');
  assert.doesNotMatch(problems(root).join('\n'), /stack page has/);
  write(dir, 'enforcement/alpha.one/laravel.md', STUB);
  write(dir, 'enforcement/alpha.one/python.md', '# a bare snippet\n');
  assert.match(problems(root).join('\n'), /alpha\.one\/python\.md: frontmatter `status`/);
});

test('touches in a change file must name rules of that principle', () => {
  const { root, dir } = fixture();
  const change = (touches) => `---\ndescription: Initial keyed version.\n${touches}---\n\n## What changed\nx\n## Why\nx\n## How to migrate\nx\n## How to enforce\nx\n`;
  write(dir, 'changes/next/change.md', change('touches: [alpha.one]\n'));
  assert.deepEqual(problems(root), []);
  write(dir, 'changes/next/change.md', change('touches: [alpha.one, alpha.gone]\n'));
  assert.match(problems(root).join('\n'), /`touches:` names "alpha.gone", which is not a rule of alpha/);
});
