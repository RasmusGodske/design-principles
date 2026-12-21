---
type: lookup-reference
title: component-packages.package-imports-listed-only
description: What a mechanical check of the rule component-packages.package-imports-listed-only, and why it exists.
---

# component-packages.package-imports-listed-only

A package imports only third-party libraries that its own manifest lists.

## What it checks

Every third-party import in a package appears in that package's own manifest.

## Why

A package that borrows the application's dependencies cannot be lifted out or used elsewhere.

## Per stack

- [TypeScript](./typescript.md)
