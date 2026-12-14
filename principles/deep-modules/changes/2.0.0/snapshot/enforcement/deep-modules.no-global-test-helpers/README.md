---
type: lookup-reference
title: deep-modules.no-global-test-helpers
description: "a global tests/helpers, tests/support or tests/common folder fails"
---

# deep-modules.no-global-test-helpers

> No test helper folder exists outside a module’s own test subtree.

## What it checks

Fails on a helpers, support or common folder directly under the test root; one inside a module’s test subtree is allowed.

## Why

A global helper folder is the junk drawer of the test side: everything lands there and nobody owns it.
