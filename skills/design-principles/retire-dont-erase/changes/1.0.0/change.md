---
description: Initial keyed version: rules with stable keys and enforcement guides.
bump: major
---

## What changed

Retire, Don't Erase now lists its rules in `rules.md`, each with a stable key, and carries enforcement guides that sort every rule into easy to check mechanically, needs review, or not worth enforcing.

## Why

A stable key lets a project say, rule by rule, how it covers or checks the principle, and lets later versions say exactly which rules changed.

## How to migrate

Nothing changes in the text. A project adds `design-principle-coverage/<principle>/<key>.md` per rule, with `status` and `version` in the frontmatter, and lists what they point at in `sources.json` (the format is described in the repository's docs).

## How to enforce

See `enforcement/index.md` for the sorted rules; each rule folder holds what it checks, why, and, for mechanical checks, a sketch per stack.
