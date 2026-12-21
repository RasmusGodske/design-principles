---
type: lookup-reference
title: component-packages.component-has-index
description: What a mechanical check of the rule component-packages.component-has-index, and why it exists.
---

# component-packages.component-has-index

Every component folder has an index that exports the component.

## What it checks

Each folder directly under a component directory contains an index file.

## Why

Without it there is no public surface to import through.

## Per stack

- [TypeScript](./typescript.md)
