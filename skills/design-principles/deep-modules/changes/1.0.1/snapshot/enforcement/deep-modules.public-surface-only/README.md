---
type: lookup-reference
title: deep-modules.public-surface-only
description: "an import from outside a module that reaches anything but its public surface fails"
---

# deep-modules.public-surface-only

> Code outside a module imports only what the module publishes.

## What it checks

For every module, nothing outside it (a parent, a child, a sibling, legacy code) imports a class that is not on its public surface. Declaring a dependency never opens an inside.

## Why

A module is only deep when callers cannot reach around its interface; the visible public surface is what makes that checkable instead of a matter of discipline.
