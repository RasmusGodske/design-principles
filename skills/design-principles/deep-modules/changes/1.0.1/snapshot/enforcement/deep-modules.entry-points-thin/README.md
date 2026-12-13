---
type: lookup-reference
title: deep-modules.entry-points-thin
description: "does this handler, command, listener or job do anything but pass its input to a public service?"
---

# deep-modules.entry-points-thin

> An entry point only delegates; no state change originates in it.

## What it checks

A reviewer asks of each handler, command, listener and job: does it contain a decision, a write or an event dispatch of its own? Anything beyond validating input and delegating moves into a public service.

## Why

Mutations that start in an entry point cannot be reused by the next entry point and bypass the invariants the service holds.
