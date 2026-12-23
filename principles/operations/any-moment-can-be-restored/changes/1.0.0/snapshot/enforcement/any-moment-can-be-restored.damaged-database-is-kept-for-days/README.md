---
type: lookup-reference
title: any-moment-can-be-restored.damaged-database-is-kept-for-days
description: What a mechanical check of the rule any-moment-can-be-restored.damaged-database-is-kept-for-days looks at, and why it exists.
---

# any-moment-can-be-restored.damaged-database-is-kept-for-days

The damaged database is kept for some days after a restore.

## What it checks

The restore command never deletes the source. Deleting it is a step of its own, on a later day.

## Why

It is the only place that still knows what was saved after the restore point.
