// What is new between two sets of principle versions: the change files in between.
import fs from 'node:fs';
import path from 'node:path';
import { splitFrontmatter } from './frontmatter.mjs';
import { COVERAGE_DIR } from './coverage.mjs';
import { loadAll } from './model.mjs';
import { compare, isVersion } from './semver.mjs';

/** The principle versions a repository last looked at, from its coverage files: the oldest per principle. */
export function recordedVersions(repoRoot) {
  const base = path.join(repoRoot, COVERAGE_DIR);
  const recorded = {};
  if (!fs.existsSync(base)) return recorded;
  for (const folder of fs.readdirSync(base, { withFileTypes: true }).filter((e) => e.isDirectory())) {
    for (const file of fs.readdirSync(path.join(base, folder.name)).filter((f) => f.endsWith('.md'))) {
      const { data } = splitFrontmatter(fs.readFileSync(path.join(base, folder.name, file), 'utf8'));
      if (!isVersion(data.version ?? '')) continue;
      if (!recorded[folder.name] || compare(data.version, recorded[folder.name]) < 0) recorded[folder.name] = data.version;
    }
  }
  return recorded;
}

/** Change files of `packageRoot` newer than `since[principle]` (a missing principle means: everything). */
export function changesSince(packageRoot, since = {}) {
  const out = [];
  for (const p of loadAll(packageRoot)) {
    const from = since[p.name];
    for (const v of p.versions) {
      if (from && compare(v, from) <= 0) continue;
      const text = fs.readFileSync(path.join(p.dir, 'changes', v, 'change.md'), 'utf8');
      const { data, body } = splitFrontmatter(text);
      out.push({ principle: p.name, version: v, description: data.description ?? '', bump: data.bump ?? null, body, file: path.join(p.dir, 'changes', v, 'change.md'), isNew: !from });
    }
  }
  return out;
}
