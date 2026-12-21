---
type: lookup-reference
title: retire-dont-erase.one-backup-per-changed-table
description: The question a reviewer asks for the rule "A migration creates one backup table for each table it changes, typed for that table's columns."
---

# retire-dont-erase.one-backup-per-changed-table

> A migration creates one backup table for each table it changes, typed for that table's columns.

## What it checks

If a migration rewrites several tables, does each have its own backup table rather than one shared generic one?

## Why

A typed backup per table restores cleanly, and a shared blob needs decoding.
