---
type: lookup-reference
title: deterministic-tests.order-independent
description: The question a reviewer asks about the rule deterministic-tests.order-independent, and why it exists.
---

# deterministic-tests.order-independent

A test gives the same answer alone and amid the whole suite.

## What it checks

A reviewer asks for the test to be run in isolation and in a different order when it fails or passes unexpectedly.

## Why

A difference between alone and in a crowd is shared state, and it is invisible in a single ordinary run.
