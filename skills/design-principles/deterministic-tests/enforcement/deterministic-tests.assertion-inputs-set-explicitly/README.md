---
type: lookup-reference
title: deterministic-tests.assertion-inputs-set-explicitly
description: The question a reviewer asks about the rule deterministic-tests.assertion-inputs-set-explicitly, and why it exists.
---

# deterministic-tests.assertion-inputs-set-explicitly

Whatever an assertion depends on is set explicitly by the test, never left to generated data.

## What it checks

A reviewer looks for assertions that loop over, filter or count generated rows whose properties the test did not set.

## Why

A test over random data may loop zero times and pass; one that builds exactly its rows fails when the logic breaks.
