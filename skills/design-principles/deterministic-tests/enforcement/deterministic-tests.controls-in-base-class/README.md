---
type: lookup-reference
title: deterministic-tests.controls-in-base-class
description: What a mechanical check of the rule deterministic-tests.controls-in-base-class, and why it exists.
---

# deterministic-tests.controls-in-base-class

The input controls are installed by the base test case, so no test has to remember them.

## What it checks

Every test case extends the base class that installs the clock, seed, network guard and state reset.

## Why

A rule every test must remember is a rule some test forgets; in the base class the careful choice is the one you get by doing nothing.

## Per stack

- [Laravel](./laravel.md)
