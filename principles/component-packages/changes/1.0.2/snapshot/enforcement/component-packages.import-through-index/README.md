---
type: lookup-reference
title: component-packages.import-through-index
description: What a mechanical check of the rule component-packages.import-through-index, and why it exists.
---

# component-packages.import-through-index

Outside a component's folder, only the folder's index is imported, apart from its fixtures and its test harness.

## What it checks

No import from outside a component folder reaches a file in it other than the index, the fixtures or the harness.

## Why

The index is the public surface; anything else may change without notice.

## Per stack

- [TypeScript](./typescript.md)
