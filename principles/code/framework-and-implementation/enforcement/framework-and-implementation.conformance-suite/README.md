---
type: lookup-reference
title: framework-and-implementation.conformance-suite
description: "a registered implementation not covered by the shared suite, or a suite containing a branch on one, fails"
---

# framework-and-implementation.conformance-suite

> One conformance suite runs against every registered implementation, with no branch for any of them.

## What it checks

The suite is parameterised over the registry, so a new implementation is covered the day it is registered, and it contains no condition on which implementation it runs against.

## Why

The executable form of shape: whatever forces a branch in the suite is semantics that leaked into the contract.
