#!/usr/bin/env node
// Structural checks for CI. `--base <ref>` also requires that a principle changed against that ref
// carries changes/next/change.md.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { locatePrinciples } from '../cli/lib/model.mjs';
import { checkStructure } from '../cli/lib/structure.mjs';
import { changedFiles } from './principle-changes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baseIndex = process.argv.indexOf('--base');
let changed = null;
if (baseIndex > -1) {
  const base = process.argv[baseIndex + 1];
  changed = locatePrinciples(root).filter(({ name, family }) => changedFiles(root, base, name, family).some((f) => !f.startsWith('changes/'))).map((p) => p.name);
}
const errors = checkStructure(root, { changed });
if (errors.length) {
  console.error(`STRUCTURE: ${errors.length} problem(s)\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('OK: every principle has keyed rules, enforcement, and a consistent version history');
