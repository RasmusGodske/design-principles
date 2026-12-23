---
type: lookup-reference
title: any-moment-can-be-restored.check-confirms-the-row-counts
description: What a mechanical check of the rule any-moment-can-be-restored.check-confirms-the-row-counts looks at, and why it exists.
---

# any-moment-can-be-restored.check-confirms-the-row-counts

The restore check confirms that each important table has about as many rows as expected.

## What it checks

The important tables are listed, with where the expected number comes from. A rehearsal with one of them emptied makes the check fail.

## Why

A table that is missing or half full gives no error.
