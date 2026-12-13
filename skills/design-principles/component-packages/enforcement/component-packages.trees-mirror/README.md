---
type: lookup-reference
title: component-packages.trees-mirror
description: What a mechanical check of the rule component-packages.trees-mirror, and why it exists.
---

# component-packages.trees-mirror

A frontend module path exists in the backend modules, or is on a list that only shrinks.

## What it checks

Each module directory in the frontend trees has the same path in the backend, unless it is on the shrinking exceptions list.

## Why

A module has one name everywhere, never invoice in one tree and invoices in another.

## Per stack

- [TypeScript](./typescript.md)
