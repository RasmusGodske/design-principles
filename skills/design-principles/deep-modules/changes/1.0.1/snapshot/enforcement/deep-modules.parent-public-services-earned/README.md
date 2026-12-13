---
type: lookup-reference
title: deep-modules.parent-public-services-earned
description: "what does this parent service enforce that no single sub-module can: a cross-sub-module transaction, an invariant, an ordering?"
---

# deep-modules.parent-public-services-earned

> A parent module has public services only when it hosts orchestration its sub-modules cannot.

## What it checks

A reviewer asks of a parent with public services: is it a delegating facade, or does it own orchestration spanning sub-modules, or the entity the parent is named after? A facade without logic fails.

## Why

Sub-modules are public peers by default; a parent that only forwards is shallow.
