---
type: lookup-reference
title: safe-deletion.archive-restorable
description: What the check looks at for the rule "A user can restore an archived thing without asking support."
---

# safe-deletion.archive-restorable

> A user can restore an archived thing without asking support.

## What it checks

A test archives a thing, restores it through the user-facing action, and asserts it is listed and usable again.

## Why

Archive is the user's undo for an accidental removal; only soft delete needs support.
