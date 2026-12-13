---
description: Initial keyed version: rules with stable keys and enforcement guides.
bump: major
---

## What changed

Retire, Don't Erase now lists its rules in `rules.md`, each with a stable key, and carries enforcement guides that sort every rule into easy to check mechanically, needs review, or not worth enforcing.

## Why

A stable key lets a project say, rule by rule, how it covers or checks the principle, and lets later versions say exactly which rules changed.

## How to migrate

Nothing changes in the text. A project adds a design-principle-coverage file with one entry per rule key.

## How to enforce

See `enforcement/index.md` for the sorted rules; each rule folder holds what it checks, why, and, for mechanical checks, a sketch per stack.
