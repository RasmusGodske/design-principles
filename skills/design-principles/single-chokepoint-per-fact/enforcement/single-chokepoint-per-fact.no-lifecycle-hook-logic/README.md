---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-lifecycle-hook-logic: what it checks'
description: 'Rules about changing data live in the service and not in model lifecycle hooks.'
---

# single-chokepoint-per-fact.no-lifecycle-hook-logic

## What it checks

Stored record classes declare no lifecycle hooks, observers or event listeners that change data.

## Why

A hook runs whichever code triggered the change and cannot be seen from the calling code.
