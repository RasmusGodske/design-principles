---
type: lookup-reference
title: deep-modules.no-cross-module-test-reach
description: "does this test build another module’s data through that module’s services or a fixture it offers, and never through its factories or internals?"
---

# deep-modules.no-cross-module-test-reach

> A module’s tests build another module’s data through that module’s creation services or a fixture it offers, never through its factories or internals.

## What it checks

A reviewer asks: does a test of module A import a factory, fixture or helper that belongs to module B, instead of building B’s data through B’s creation services or a fixture B offers on its public surface? No exception is made for factories. Either A’s test should go through what B offers, or the modules are more entangled than the boundary claims.

## Why

If a module’s tests cannot be written without reaching into another module’s inside, the module is not deep. A shared factory also bypasses the logic the services hold; building through the creation and update services tests them as a side effect.
