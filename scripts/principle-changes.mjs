// Which files of a principle changed against a base ref, compared by content: a principle folder that only moved
// (skills/design-principles/<name> -> principles/<name>) has changed no file.
import { execFileSync } from 'node:child_process';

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

/** Where the principles were on the base: `principles/`, or `skills/design-principles/` before they moved. */
export function baseLocation(root, base) {
  return exists(root, `${base}:${PRINCIPLES}`) ? PRINCIPLES : OLD_PRINCIPLES;
}

/** Files (relative to the principle folder) that differ between the base and HEAD, by content. */
export function changedFiles(root, base, name) {
  const mergeBase = git(root, ['merge-base', base, 'HEAD']).trim();
  const before = `${mergeBase}:${baseLocation(root, mergeBase)}/${name}`;
  const after = `HEAD:${PRINCIPLES}/${name}`;
  if (!exists(root, after)) return [];
  if (!exists(root, before)) return git(root, ['ls-tree', '-r', '--name-only', after]).split('\n').filter(Boolean);
  return git(root, ['diff', '--no-renames', '--name-only', before, after]).split('\n').filter(Boolean);
}
