import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export function tmp() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'dp-test-'));
}

export function write(root, file, content) {
  const full = path.join(root, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

export const CHANGE = (extra = '') => `---\ndescription: Initial keyed version.\n${extra}---\n\n## What changed\nx\n## Why\nx\n## How to migrate\nx\n## How to enforce\nx\n`;

export const RULES = (keys, retired = []) =>
  `---\ntype: lookup-reference\ntitle: Rules\ndescription: Rules.\n---\n\n# Rules\n\n## Rules\n${keys.map((k) => `- \`${k}\`: The statement of ${k} in a full sentence.`).join('\n')}\n\n## Retired\n${retired.map((k) => `- \`${k}\`: retired, replaced by a stricter rule.`).join('\n')}\n`;

export const INDEX = (mechanical = [], review = [], skip = []) =>
  `---\ntype: lookup-reference\ntitle: Enforcement\ndescription: Enforcement.\n---\n\n# Enforcement\n\n## Easy to check mechanically\n${mechanical.map((k) => `- \`${k}\`: x`).join('\n')}\n\n## Needs review\n${review.map((k) => `- \`${k}\`: x`).join('\n')}\n\n## Not worth enforcing\n${skip.map((k) => `- \`${k}\`: x`).join('\n')}\n`;

/** A package root with one principle `alpha` carrying the given keys, unreleased (changes/next) unless `version` is given. */
export function fixture({ keys = ['alpha.one', 'alpha.two'], retired = [], version = null, next = true, pkgVersion = '1.0.0' } = {}) {
  const root = tmp();
  const dir = 'principles/code/alpha';
  write(root, 'principles/code/README.md', '# Code\n');
  write(root, 'package.json', JSON.stringify({ name: '@x/design-principles', version: pkgVersion }));
  write(root, '.claude-plugin/plugin.json', JSON.stringify({ name: 'x', version: pkgVersion }));
  write(root, `${dir}/README.md`, '# Alpha\n\nThe principle.\n');
  write(root, `${dir}/rules.md`, RULES(keys, retired));
  write(root, `${dir}/enforcement/index.md`, INDEX([], [], keys));
  if (version) {
    write(root, `${dir}/changes/${version}/change.md`, CHANGE());
    write(root, `${dir}/changes/${version}/snapshot/README.md`, '# Alpha\n\nThe principle.\n');
    write(root, `${dir}/changes/${version}/snapshot/rules.md`, RULES(keys, retired));
    write(root, `${dir}/changes/${version}/snapshot/enforcement/index.md`, INDEX([], [], keys));
  }
  if (next) write(root, `${dir}/changes/next/change.md`, CHANGE());
  return { root, dir: path.join(root, dir) };
}
