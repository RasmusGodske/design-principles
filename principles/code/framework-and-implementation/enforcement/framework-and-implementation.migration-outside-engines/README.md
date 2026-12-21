---
type: lookup-reference
title: framework-and-implementation.migration-outside-engines
description: "does the migration depend only on the engines’ public read and authoring surfaces?"
---

# framework-and-implementation.migration-outside-engines

> The transform between two engine versions lives in a module outside both engines.

## What it checks

A reviewer asks: does the module that moves a record from one engine to the next sit outside both, and use only the old engine’s export surface and the new engine’s normal authoring surface?

## Why

The one sanctioned bridge keeps engines unaware of each other.
