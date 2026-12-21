// What is new between two sets of principle versions: the change files in between.
import fs from 'node:fs';
import path from 'node:path';
import { splitFrontmatter } from './frontmatter.mjs';
import { COVERAGE_DIR } from './coverage.mjs';
import { KEY_PATTERN, loadAll, ruleDiff, snapshotRules } from './model.mjs';
import { compare, isVersion, parse } from './semver.mjs';

/** The principle versions a repository last looked at, from its coverage files: the oldest per principle. */
export function recordedVersions(repoRoot) {
  const base = path.join(repoRoot, COVERAGE_DIR);
  const recorded = {};
  if (!fs.existsSync(base)) return recorded;
  // A file sits in its principle's folder, or flat in the coverage folder (then the key's first word is the principle).
  const files = [];
  for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      for (const file of fs.readdirSync(path.join(base, entry.name)).filter((f) => f.endsWith('.md'))) files.push({ principle: entry.name, full: path.join(base, entry.name, file) });
    } else if (entry.name.endsWith('.md') && KEY_PATTERN.test(entry.name.slice(0, -3))) files.push({ principle: entry.name.split('.')[0], full: path.join(base, entry.name) });
  }
  for (const { principle, full } of files) {
    const { data } = splitFrontmatter(fs.readFileSync(full, 'utf8'));
    if (!isVersion(data.version ?? '')) continue;
    if (!recorded[principle] || compare(data.version, recorded[principle]) < 0) recorded[principle] = data.version;
  }
  return recorded;
}

/** Change files of `packageRoot` newer than `since[principle]` (a missing principle means: everything), of the families given (all when none). */
export function changesSince(packageRoot, since = {}, { families = null } = {}) {
  const out = [];
  for (const p of loadAll(packageRoot, { families })) {
    const from = since[p.name];
    for (const [i, v] of p.versions.entries()) {
      if (from && compare(v, from) <= 0) continue;
      const previous = i > 0 ? p.versions[i - 1] : null;
      const level = levelOf(previous, v);
      const after = snapshotRules(p, v);
      const before = previous ? snapshotRules(p, previous) : new Map();
      const rules = after && before ? ruleDiff(before, after) : null;
      const text = fs.readFileSync(path.join(p.dir, 'changes', v, 'change.md'), 'utf8');
      const { data, body } = splitFrontmatter(text);
      out.push({ principle: p.name, version: v, description: data.description ?? '', bump: data.bump ?? null, level, rules, touches: [data.touches ?? []].flat(), body, file: path.join(p.dir, 'changes', v, 'change.md'), isNew: !from });
    }
  }
  return out;
}

/** The level a version stands at against the one before it: from the numbers, so it never depends on a field. */
function levelOf(previous, version) {
  if (!previous) return 'major';
  const [a, b] = [parse(previous), parse(version)];
  return b[0] > a[0] ? 'major' : b[1] > a[1] ? 'minor' : 'patch';
}
