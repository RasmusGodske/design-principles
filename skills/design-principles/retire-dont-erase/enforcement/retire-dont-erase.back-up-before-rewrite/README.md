---
type: lookup-reference
title: retire-dont-erase.back-up-before-rewrite
description: What the check looks at for the rule "A migration that rewrites existing values first copies the old and new values to a backup table made for that migration."
---

# retire-dont-erase.back-up-before-rewrite

> A migration that rewrites existing values first copies the old and new values to a backup table made for that migration.

## What it checks

A static check flags migrations that update existing rows without creating a table with the backup prefix in the same migration.

## Why

Without the old values there is nothing to roll back to.
