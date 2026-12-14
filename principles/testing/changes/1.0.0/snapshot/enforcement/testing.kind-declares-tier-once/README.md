---
type: lookup-reference
title: testing.kind-declares-tier-once
description: The question a reviewer asks about the rule testing.kind-declares-tier-once, and why it exists.
---

# testing.kind-declares-tier-once

A kind whose cost is uniform declares its tier once at its branch, not in each file.

## What it checks

A reviewer looks for a base class or suite default instead of per-file declarations in a branch of uniform cost.

## Why

Per-file repetition drifts; the untagged-is-cheapest default only fits where cost varies test by test.
