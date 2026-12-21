---
type: lookup-reference
title: deep-modules.legacy-callers-move-with-code
description: "did every caller of the migrated code switch to the public surface in this change?"
---

# deep-modules.legacy-callers-move-with-code

> When old code is migrated into a module, its callers move to the public surface in the same change.

## What it checks

A reviewer asks: after this extraction, does any caller still reach into the moved code through its old path or its internals? Surface restructuring plans before doing them; keep it out of unrelated feature work.

## Why

An extraction that leaves callers behind creates a boundary nobody respects.
