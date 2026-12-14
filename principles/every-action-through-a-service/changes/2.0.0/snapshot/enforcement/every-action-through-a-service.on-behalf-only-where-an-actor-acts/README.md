---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-only-where-an-actor-acts: what it checks'
description: 'An on-behalf service exists exactly when a handler, tool or job acting for someone needs that action.'
---

# every-action-through-a-service.on-behalf-only-where-an-actor-acts

## What it checks

For each on-behalf service: which actor-driven entry point calls it? For each service with none, is there an actor-driven path that skips it?

## Why

An unused guard is dead weight, and a missing one is a back door.
