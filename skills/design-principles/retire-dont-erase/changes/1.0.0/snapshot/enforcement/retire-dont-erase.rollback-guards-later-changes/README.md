---
type: lookup-reference
title: retire-dont-erase.rollback-guards-later-changes
description: What the check looks at for the rule "A rollback overwrites no row that changed after the migration."
---

# retire-dont-erase.rollback-guards-later-changes

> A rollback overwrites no row that changed after the migration.

## What it checks

A test changes a migrated row after the migration, rolls back, and asserts that row keeps its later value and is reported.

## Why

Silently overwriting a later change turns a safety net into data loss.
