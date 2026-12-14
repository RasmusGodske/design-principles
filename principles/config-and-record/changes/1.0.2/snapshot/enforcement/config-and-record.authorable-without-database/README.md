---
type: lookup-reference
title: config-and-record.authorable-without-database
description: What the check looks at for the rule "A Config graph can be built, cross-referenced and validated in memory with no database."
---

# config-and-record.authorable-without-database

> A Config graph can be built, cross-referenced and validated in memory with no database.

## What it checks

A test constructs a complete Config graph, with its parts referring to each other by key, and validates it without any database connection or application boot.

## Why

If authoring needs a live database in dependency order, a database-assigned key has leaked into the reference language.
