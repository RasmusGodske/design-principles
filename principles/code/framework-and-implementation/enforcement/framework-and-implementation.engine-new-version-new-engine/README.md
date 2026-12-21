---
type: lookup-reference
title: framework-and-implementation.engine-new-version-new-engine
description: "does this change alter an existing engine’s behaviour for records already authored under it?"
---

# framework-and-implementation.engine-new-version-new-engine

> An engine is never rewritten in place; a new version is a new engine with a new key.

## What it checks

A reviewer asks: does the change found a new engine beside the old, or edit the old one so that its records evaluate differently? Shared code promoted out of two engines trades part of this guarantee away; the cost should be stated.

## Why

Records must keep working exactly as authored; coexistence is the normal state, retirement a migration project.
