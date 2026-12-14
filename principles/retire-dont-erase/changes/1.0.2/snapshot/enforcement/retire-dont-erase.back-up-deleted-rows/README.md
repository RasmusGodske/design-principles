---
type: lookup-reference
title: retire-dont-erase.back-up-deleted-rows
description: What the check looks at for the rule "A migration that deletes rows first copies the whole rows to a backup table."
---

# retire-dont-erase.back-up-deleted-rows

> A migration that deletes rows first copies the whole rows to a backup table.

## What it checks

A static check flags migrations that delete rows without creating a table with the backup prefix in the same migration.

## Why

A deleted row cannot come back from a rollback unless it was copied first.
