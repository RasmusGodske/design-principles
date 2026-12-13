---
type: lookup-reference
title: deep-modules.modules-root-only
description: "a directory shaped like a module (README plus a public surface) found outside the modules root fails"
---

# deep-modules.modules-root-only

> Every module lives under the one modules root, never loose beside it.

## What it checks

Walks the source tree and fails on any directory that has the shape of a module (a README next to a public-surface folder) and sits outside the modules root. Code that pre-dates the convention has no public surface, so it is not flagged.

## Why

The modules root is what keeps module code and grandfathered code from interleaving; a glance at the tree then says which is which.
