---
type: lookup-reference
title: 'every-action-through-a-service.actor-type-defined-once: what it checks'
description: 'The codebase defines once what an actor is, and every on-behalf service receives that type.'
---

# every-action-through-a-service.actor-type-defined-once

## What it checks

Is there one definition of what an on-behalf service receives (a user, a principal and performer pair, a tenant member), used consistently?

## Why

Two definitions mean every service must handle both.
