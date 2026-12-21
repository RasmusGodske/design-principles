---
type: lookup-reference
title: component-packages.layers-keep-direction
description: What a mechanical check of the rule component-packages.layers-keep-direction, and why it exists.
---

# component-packages.layers-keep-direction

A lower layer never imports a higher one.

## What it checks

No file in the generic package imports the domain package, and within it no primitive imports a pattern or shell.

## Why

A generic component that starts to need a domain word has moved; the direction check shows it at once.

## Per stack

- [TypeScript](./typescript.md)
