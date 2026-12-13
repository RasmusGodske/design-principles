// Where a repository refers to rule keys, and which references no longer point at a live rule.
import fs from 'node:fs';
import path from 'node:path';
import { COVERAGE_DIR } from './coverage.mjs';
import { loadAll } from './model.mjs';

const SKIP_DIRS = new Set(['node_modules', '.git', 'vendor', 'target', 'dist', 'build', COVERAGE_DIR]);
const FILE_EXTENSIONS = 'md|json|ya?ml|m?js|cjs|ts|tsx|php|rs|py|vue|toml|txt|lock|css|html';

export function findRefs(packageRoot, repoRoot) {
  const principles = loadAll(packageRoot);
  const live = new Set(principles.flatMap((p) => p.rules.map((r) => r.key)));
  const retired = new Set(principles.flatMap((p) => p.retired.map((r) => r.key)));
  const prefixes = principles.map((p) => p.name.replace(/-/g, '\\-')).join('|');
  const pattern = new RegExp(`(?<![\\w./-])(?:${prefixes})\\.[a-z0-9]+(?:-[a-z0-9]+)*(?![\\w-])(?!\\.(?:${FILE_EXTENSIONS})\\b)`, 'g');
  const found = new Map(); // key -> [{file, line}]
  const problems = [];
  const visit = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) visit(full);
        continue;
      }
      if (fs.statSync(full).size > 1_000_000) continue;
      const text = fs.readFileSync(full, 'utf8');
      if (text.includes('\0')) continue;
      text.split('\n').forEach((line, i) => {
        for (const m of line.matchAll(pattern)) {
          if (new RegExp(`\\.(${FILE_EXTENSIONS})$`).test(m[0])) continue;
          const where = { file: path.relative(repoRoot, full), line: i + 1 };
          if (!found.has(m[0])) found.set(m[0], []);
          found.get(m[0]).push(where);
          if (retired.has(m[0])) problems.push(`${where.file}:${where.line}: "${m[0]}" is a retired rule`);
          else if (!live.has(m[0])) problems.push(`${where.file}:${where.line}: "${m[0]}" is not a rule of the installed version`);
        }
      });
    }
  };
  visit(repoRoot);
  return { found, problems };
}
