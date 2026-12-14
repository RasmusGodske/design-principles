---
type: lookup-reference
title: component-packages.package-is-pure
description: What a mechanical check of the rule component-packages.package-is-pure, and why it exists.
---

# component-packages.package-is-pure

A package file, tests included, imports nothing of the application, the request library or the route helper.

## What it checks

No file under a package imports the application, a request library or a route helper, and the package's own compiler and test configs know no application path so such an import does not resolve.

## Why

A component that knows nothing of the server can be shown, tested and designed with nothing of the application around it.

## Per stack

- [TypeScript](./typescript.md)
