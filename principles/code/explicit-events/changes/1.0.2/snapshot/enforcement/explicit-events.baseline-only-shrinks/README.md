---
type: lookup-reference
title: explicit-events.baseline-only-shrinks
description: What a mechanical check of the rule explicit-events.baseline-only-shrinks, and why it exists.
---

# explicit-events.baseline-only-shrinks

The list of known remaining violations never gains an entry.

## What it checks

The suppression baseline on the branch has no entry the base branch's baseline lacked.

## Why

"Convert when touched" only converges if the debt cannot grow.

## Per stack

- [TypeScript](./typescript.md)
