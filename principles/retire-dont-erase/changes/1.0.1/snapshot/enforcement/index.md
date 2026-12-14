---
type: lookup-reference
title: Retire, Don't Erase — enforcement
description: Every rule of retire, don't erase sorted by how it can be enforced: easy to check mechanically, needs review, or not worth enforcing.
---

# Retire, Don't Erase — enforcement

These are suggestions, never implementations: the shape of a check, in a few lines, for a project to adapt. Nothing here is run for you.

## Easy to check mechanically

- `retire-dont-erase.retire-instead-of-drop`: a migration check that flags a drop of anything not already retired.
- `retire-dont-erase.drop-retired-separately`: no migration both retires something and drops something.
- `retire-dont-erase.back-up-before-rewrite`: a migration that updates rows must also create a backup table.
- `retire-dont-erase.back-up-deleted-rows`: a migration that deletes rows must also create a backup table.
- `retire-dont-erase.rollback-restores-data`: a round-trip test: seed, migrate, roll back, compare.
- `retire-dont-erase.rollback-guards-later-changes`: a round-trip test where a row changes between migrate and rollback.
- `retire-dont-erase.note-on-retired`: a schema check that retired and backup objects have a comment.

## Needs review

- `retire-dont-erase.one-backup-per-changed-table`: one backup per source table, named for its source and purpose.
- `retire-dont-erase.backup-holds-only-whats-needed`: backup columns are the changed ones plus a key.

## Not worth enforcing

None.
