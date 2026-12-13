---
type: lookup-reference
title: framework-and-implementation.engines-never-reach-each-other
description: "an import from one engine into another fails"
---

# framework-and-implementation.engines-never-reach-each-other

> No engine imports another engine.

## What it checks

Engines (implementations that evolve by version) import only the framework’s published surface; any import between two engines fails.

## Why

Engines share only through the framework, so a retired engine can be deleted without touching a living one.
