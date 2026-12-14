---
type: lookup-reference
title: framework-and-implementation.unknown-key-fails-loudly
description: "resolving a key that is not registered must raise, not return a default or null"
---

# framework-and-implementation.unknown-key-fails-loudly

> The registry fails with an error on an unknown key and never falls back silently.

## What it checks

A test resolves a key that was never registered and expects an error; a grep for a default or a null coalescing around the lookup fails too.

## Why

A missing implementation is a data or configuration bug, and a silent fallback hides it until the wrong behaviour reaches a customer.
