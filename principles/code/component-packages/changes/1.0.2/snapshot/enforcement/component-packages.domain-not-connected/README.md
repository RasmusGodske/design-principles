---
type: lookup-reference
title: component-packages.domain-not-connected
description: What a mechanical check of the rule component-packages.domain-not-connected, and why it exists.
---

# component-packages.domain-not-connected

The domain package imports neither the connected layer nor the legacy folder.

## What it checks

No file in the domain package imports from the connected layer or the legacy folder.

## Why

It keeps the domain package pure; what needs the server stays on the connected side.

## Per stack

- [TypeScript](./typescript.md)
