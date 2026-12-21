---
type: lookup-reference
title: retire-dont-erase.rollback-restores-data
description: What the check looks at for the rule "Rolling back a migration restores the original data, not only the schema."
---

# retire-dont-erase.rollback-restores-data

> Rolling back a migration restores the original data, not only the schema.

## What it checks

For each data-changing migration, a test seeds rows, runs the migration and its rollback, and asserts the rows equal their original values.

## Why

A column that comes back empty or defaulted is not a rollback.
