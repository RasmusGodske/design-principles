// Which files of a principle changed against a base ref, compared by content: a principle folder that only moved
// (skills/design-principles/<name> -> principles/<name> -> principles/<family>/<name>) has changed no file.
import { execFileSync } from 'node:child_process';
import { FAMILIES } from '../cli/lib/model.mjs';

const git = (root, args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const exists = (root, spec) => {
  try {
    git(root, ['rev-parse', '--verify', '--quiet', spec]);
    return true;
  } catch {
    return false;
  }
};

export const PRINCIPLES = 'principles';
const OLD_PRINCIPLES = 'skills/design-principles';

/**
 * Where a principle was on a ref: `principles/<family>/<name>` (in any family: it may have moved), `principles/<name>` before the families, or
 * `skills/design-principles/<name>` before that. Null when it was not there.
 */
export function principleAt(root, ref, name, family) {
  // Its family now first, then any other (a principle that moved between families), then the layouts before the families.
  const families = [family, ...FAMILIES.filter((f) => f !== family)];
  const candidates = [...families.map((f) => `${PRINCIPLES}/${f}/${name}`), `${PRINCIPLES}/${name}`, `${OLD_PRINCIPLES}/${name}`];
  return candidates.find((c) => exists(root, `${ref}:${c}/README.md`)) ?? null;
}

/** Files (relative to the principle folder) that differ between the base and HEAD, by content: a principle that only moved (to another folder or family) has changed none. */
export function changedFiles(root, base, name, family) {
  const mergeBase = git(root, ['merge-base', base, 'HEAD']).trim();
  const was = principleAt(root, mergeBase, name, family);
  const before = was && `${mergeBase}:${was}`;
  const after = `HEAD:${PRINCIPLES}/${family}/${name}`;
  if (!exists(root, after)) return [];
  if (!before) return git(root, ['ls-tree', '-r', '--name-only', after]).split('\n').filter(Boolean);
  return git(root, ['diff', '--no-renames', '--name-only', before, after]).split('\n').filter(Boolean);
}
