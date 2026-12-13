#!/usr/bin/env node
// Structural checks for CI. `--base <ref>` also requires that a principle changed against that ref
// carries changes/next/change.md.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkStructure } from '../cli/lib/structure.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baseIndex = process.argv.indexOf('--base');
let changed = null;
if (baseIndex > -1) {
  const base = process.argv[baseIndex + 1];
  const out = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`, '--', 'skills/design-principles'], { cwd: root, encoding: 'utf8' });
  changed = [...new Set(out.split('\n').map((f) => /^skills\/design-principles\/([^/]+)\/(?!changes\/)/.exec(f)?.[1]).filter(Boolean))];
}
const errors = checkStructure(root, { changed });
if (errors.length) {
  console.error(`STRUCTURE: ${errors.length} problem(s)\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('OK: every principle has keyed rules, enforcement, and a consistent version history');
