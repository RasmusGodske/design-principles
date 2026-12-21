---
type: lookup-reference
title: deep-modules.reserved-root-only
description: "a file or folder at a module root outside the closed list fails"
---

# deep-modules.reserved-root-only

> A module’s root holds only its README, its wiring file and the reserved role folders.

## What it checks

Lists the entries directly under each module and fails on any that is not the README, the wiring file or a reserved role folder (public, services, models, data, enums, entrypoints or their stack spellings, modules, working agreements). A loose class at the root fails the same way.

## Why

With only reserved names at the root, the tree itself says what is structure and what is a child, and a module has exactly one place for its children.
