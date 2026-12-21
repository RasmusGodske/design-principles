---
type: lookup-reference
title: retire-dont-erase.backup-holds-only-whats-needed
description: The question a reviewer asks for the rule "A backup table holds only what the rollback needs."
---

# retire-dont-erase.backup-holds-only-whats-needed

> A backup table holds only what the rollback needs.

## What it checks

Does the backup copy only the changed values and the row key, rather than whole rows that are not being deleted?

## Why

A backup is a copy of data, so it should not widen what is kept.
