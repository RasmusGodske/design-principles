---
description: The principles moved from skills/design-principles/ to principles/; the skill is a short entry point, and a standalone design-principles.skill is built and attached to every release.
bump: major
---

## What changed

- Every principle moved from `skills/design-principles/<principle>/` to `principles/<principle>/`, with its README, rules, examples, enforcement and changes (the frozen snapshots too). Rule keys, principle versions and principle text are unchanged; only paths change.
- `principles/README.md` is the index (which lens, when); `skills/design-principles/SKILL.md` is now a short entry point that points into `principles/`. The plugin installs the whole repository, so the pointers work there.
- Every release builds `design-principles.skill`, a self-contained skill (`SKILL.md` at the top, `principles/` beside it, links rewritten to resolve inside it) and attaches it to the GitHub release. CI builds and checks it on every pull request.

## Why

The principles are what this repository is for; the skill is one of several ways to hand them out and must not shape the repository.

## How to migrate

Most adopters do nothing: coverage files point at rule keys, and the command line (`list`, `show`, `whatsnew`, `coverage`, `refs`) finds the principles in the installed package. Only a path into the package changes: `node_modules/@rasmusgodske/design-principles/principles/<principle>/` instead of `.../skills/design-principles/<principle>/`. A repository that links to files inside the package, or that symlinked `skills/design-principles` as a skill, should link to `principles/` or unzip `design-principles.skill` from the release.

## How to enforce

Nothing changes; the checks are the same.
