---
type: lookup-reference
title: deep-modules.no-cross-module-test-reach
description: "does this test import another module’s fixture or internals?"
---

# deep-modules.no-cross-module-test-reach

> A module’s tests build their data from the module’s own fixtures, never from another module’s.

## What it checks

A reviewer asks: does a test of module A import a fixture, factory or helper that belongs to module B? Either A’s test data should be A’s, or the modules are more entangled than the boundary claims.

## Why

If a module’s tests cannot be written without reaching into another module’s inside, the module is not deep.
