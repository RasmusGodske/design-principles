---
type: lookup-reference
title: deep-modules.sub-module-owns-something
description: "what does this sub-module own that is not a page, screen, tab, list, query or picker?"
---

# deep-modules.sub-module-owns-something

> A sub-module owns a record or a rule of the domain, never only a way of presenting it.

## What it checks

A reviewer asks: write down what the sub-module owns. If the honest answer is only a list, a page, an export or a picker, it presents the parent’s entities and its classes go in the module that owns the entity. If no module owns the entity yet, a module named after the entity is founded, never one named after the first service.

## Why

A presentation owns nothing, and the same view is shown in several places, so a module named after one of them misleads about the others.
