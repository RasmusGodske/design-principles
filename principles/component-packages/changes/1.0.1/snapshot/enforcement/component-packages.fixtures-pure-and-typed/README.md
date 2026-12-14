---
type: lookup-reference
title: component-packages.fixtures-pure-and-typed
description: What a mechanical check of the rule component-packages.fixtures-pure-and-typed, and why it exists.
---

# component-packages.fixtures-pure-and-typed

Fixtures are plain data typed against the component inputs.

## What it checks

Fixture files compile against the component's input types and import nothing that talks to a server.

## Why

A breaking change to an input breaks its fixtures and examples loudly, which is the point.

## Per stack

- [TypeScript](./typescript.md)
