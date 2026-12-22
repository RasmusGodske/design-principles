---
type: lookup-reference
title: explicit-events.format-moved-by-migration
description: The question a reviewer asks about the rule explicit-events.format-moved-by-migration, and why it exists.
---

# explicit-events.format-moved-by-migration

Stored data moves to a new format in a migration, never in somebody's save.

## What it checks

When a change introduces a new stored format: which migration moves the old data, and does the save path leave an old value alone until then?

## Why

A migration can be tried, counted and undone; a move that happens one save at a time can not, and leaves both formats in place for years.
