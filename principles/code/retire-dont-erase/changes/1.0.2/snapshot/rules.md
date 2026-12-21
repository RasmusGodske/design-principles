---
type: lookup-reference
title: Retire, Don't Erase — rules
description: Every rule of retire, don't erase as one statement with its stable key, for projects that cover, check or review them one by one.
---

# Retire, Don't Erase — rules

## Rules

- `retire-dont-erase.retire-instead-of-drop`: A migration retires a column or table by renaming it with a retired prefix instead of dropping it.
- `retire-dont-erase.drop-retired-separately`: A retired column or table is dropped only in a later migration of its own.
- `retire-dont-erase.back-up-before-rewrite`: A migration that rewrites existing values first copies the old and new values to a backup table made for that migration.
- `retire-dont-erase.back-up-deleted-rows`: A migration that deletes rows first copies the whole rows to a backup table.
- `retire-dont-erase.rollback-restores-data`: Rolling back a migration restores the original data, not only the schema.
- `retire-dont-erase.rollback-guards-later-changes`: A rollback overwrites no row that changed after the migration.
- `retire-dont-erase.note-on-retired`: Every retired or backup table and column carries a comment saying which migration created it.
- `retire-dont-erase.one-backup-per-changed-table`: A migration creates one backup table for each table it changes, typed for that table's columns.
- `retire-dont-erase.backup-holds-only-whats-needed`: A backup table holds only what the rollback needs.

## Retired

None yet.
