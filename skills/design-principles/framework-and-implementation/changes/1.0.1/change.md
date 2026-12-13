---
description: The Retired section says "None yet." instead of being an empty heading. Rules not worth enforcing have an enforcement page.
bump: patch
---

## What changed

`## Retired` in rules.md says "None yet." where no rule has been retired, so an empty heading no longer looks like something was lost. The rules the principle lists as not worth enforcing now each have a page in enforcement/ that says why, so a rule key always has a place to look it up.

No rule, key or statement changes.

## Why

Adopters read the empty heading and the missing enforcement folders as unfinished work (reported by two repositories that adopted the package).

## How to migrate

Nothing.

## How to enforce

Nothing changes; the checks are the same.
