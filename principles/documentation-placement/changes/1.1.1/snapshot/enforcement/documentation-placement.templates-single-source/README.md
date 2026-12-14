---
type: lookup-reference
title: documentation-placement.templates-single-source
description: What a mechanical check of the rule documentation-placement.templates-single-source, and why it exists.
---

# documentation-placement.templates-single-source

A reusable template exists in one canonical home and is not copied.

## What it checks

No two template files have the same content hash.

## Why

Identical copies in several trees are guaranteed to drift.

## Per stack

- [Script](./script.md)
