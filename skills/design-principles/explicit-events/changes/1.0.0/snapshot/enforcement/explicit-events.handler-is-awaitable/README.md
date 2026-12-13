---
type: lookup-reference
title: explicit-events.handler-is-awaitable
description: The question a reviewer asks about the rule explicit-events.handler-is-awaitable, and why it exists.
---

# explicit-events.handler-is-awaitable

A component whose event starts work takes the handler as a function prop.

## What it checks

A reviewer checks components that start a save or a reload accept the handler as a prop instead of only emitting a plain event.

## Why

A plain emitted event discards the listener's return value, so a person or a driving client could only wait for a time window.
