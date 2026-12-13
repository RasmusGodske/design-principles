---
type: lookup-reference
title: deterministic-tests.randomness-is-seeded
description: What a mechanical check of the rule deterministic-tests.randomness-is-seeded, and why it exists.
---

# deterministic-tests.randomness-is-seeded

Each test seeds its random generator from its own name.

## What it checks

The base test case seeds fake data per test, and tests and factories avoid generators that cannot be seeded.

## Why

Data stays varied across tests yet identical on every run of the same test, so a failure reproduces.

## Per stack

- [Laravel](./laravel.md)
