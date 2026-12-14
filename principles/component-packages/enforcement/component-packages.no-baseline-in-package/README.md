---
type: lookup-reference
title: component-packages.no-baseline-in-package
description: What a mechanical check of the rule component-packages.no-baseline-in-package, and why it exists.
---

# component-packages.no-baseline-in-package

Nothing inside a package is on a baseline or suppression list.

## What it checks

No lint suppression, baseline entry or skip marker refers to a file under a package.

## Why

A package is held to the full standard; a problem found there is fixed, not listed.

## Per stack

- [TypeScript](./typescript.md)
