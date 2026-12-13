---
type: lookup-reference
title: component-packages.legacy-only-shrinks
description: What a mechanical check of the rule component-packages.legacy-only-shrinks, and why it exists.
---

# component-packages.legacy-only-shrinks

No file is added to the legacy folder.

## What it checks

Every file on disk is listed, every listed file exists, and the list has no entry the base branch's list lacked.

## Why

It turns "nothing new is added here" into a fact; the folder is done when it is empty.

## Per stack

- [TypeScript](./typescript.md)
