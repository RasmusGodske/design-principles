---
type: lookup-reference
title: framework-and-implementation.no-branch-on-key
description: "a comparison, switch or match on an implementation key inside the framework namespace fails"
---

# framework-and-implementation.no-branch-on-key

> Framework code never branches on an implementation’s key.

## What it checks

Searches the framework’s own code (not the implementations) for comparisons, switch cases and match arms on a key or on a concrete implementation class.

## Why

Every such branch is an interface method waiting to be declared; left as a branch it hard-codes one implementation’s worldview into the host.
