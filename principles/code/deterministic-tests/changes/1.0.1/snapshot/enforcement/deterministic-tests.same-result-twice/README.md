---
type: lookup-reference
title: deterministic-tests.same-result-twice
description: What a mechanical check of the rule deterministic-tests.same-result-twice, and why it exists.
---

# deterministic-tests.same-result-twice

Running the suite twice gives every test the same result and the same assertion count.

## What it checks

Two runs produce identical per-test results and assertion counts; any difference names a hidden input.

## Why

It is the direct detector of a hidden input, and it keeps cached or replayed results honest.

## Per stack

- [Laravel](./laravel.md)
