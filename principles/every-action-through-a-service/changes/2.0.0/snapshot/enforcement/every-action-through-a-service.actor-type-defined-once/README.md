---
type: lookup-reference
title: 'every-action-through-a-service.actor-type-defined-once: what it checks'
description: 'Every on-behalf service receives the one type the codebase defines for an actor.'
---

# every-action-through-a-service.actor-type-defined-once

## What it checks

Is there one definition of what an on-behalf service receives (a user, a principal and performer pair, a tenant member), used consistently?

## Why

Two definitions mean every service must handle both.
