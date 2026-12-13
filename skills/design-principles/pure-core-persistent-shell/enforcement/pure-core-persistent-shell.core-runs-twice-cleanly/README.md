---
type: lookup-reference
title: pure-core-persistent-shell.core-runs-twice-cleanly
description: "a core whose second run differs from its first, or leaves a row behind, fails"
---

# pure-core-persistent-shell.core-runs-twice-cleanly

> Running a core twice in a row has no consequence and gives the same result.

## What it checks

For each core, a test runs it twice on the same input, compares the results, and compares a row count or recorded effects before and after.

## Why

The double-run test is the cheapest probe for impurity hiding inside logic.
