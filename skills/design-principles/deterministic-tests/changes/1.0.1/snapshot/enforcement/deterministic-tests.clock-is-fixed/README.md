---
type: lookup-reference
title: deterministic-tests.clock-is-fixed
description: What a mechanical check of the rule deterministic-tests.clock-is-fixed, and why it exists.
---

# deterministic-tests.clock-is-fixed

Every test starts at the same fixed moment unless it states another.

## What it checks

The base test case sets one fixed moment (a weekday, mid-month, midday), and code and tests read the time only through the controllable clock.

## Why

A test that meets the real clock passes all day and fails at half past midnight, and nobody can tell that from a real regression.

## Per stack

- [Laravel](./laravel.md)
