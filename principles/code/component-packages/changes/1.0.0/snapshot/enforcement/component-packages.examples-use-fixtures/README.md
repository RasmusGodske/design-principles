---
type: lookup-reference
title: component-packages.examples-use-fixtures
description: What a mechanical check of the rule component-packages.examples-use-fixtures, and why it exists.
---

# component-packages.examples-use-fixtures

A page's examples take their data from the component's fixtures and render with nothing of an application around them.

## What it checks

Examples import the component's fixtures and are mounted without application providers.

## Why

One source of sample data keeps the page, the tests and any design tool in step.

## Per stack

- [TypeScript](./typescript.md)
