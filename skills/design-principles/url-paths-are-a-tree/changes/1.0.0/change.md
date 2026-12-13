---
description: Initial keyed version: rules with stable keys and enforcement guides.
bump: major
---

## What changed

The principle now lists its 14 rules in `rules.md`, each with a stable key, and sorts them in `enforcement/index.md` into easy to check mechanically, needs review and not worth enforcing. The text of the principle is unchanged.

## Why

A project can now say which rules it follows, check the mechanical ones in its own stack, and see which rule changed when it upgrades.

## How to migrate

Nothing changes in the text. Add `design-principle-coverage/<principle>/<key>.md` per rule, with `status` and `version` in the frontmatter, and lists what they point at in `sources.json` (the format is described in the repository's docs).

## How to enforce

Read `enforcement/index.md`: it sorts every rule, and each rule that can be checked has a folder with what it checks, why, and a suggested shape per stack.
