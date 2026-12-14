---
type: lookup-reference
title: explicit-events.no-watcher-requests
description: What a mechanical check of the rule explicit-events.no-watcher-requests, and why it exists.
---

# explicit-events.no-watcher-requests

A watcher callback sends no request, navigation or form submit.

## What it checks

No call to a request, navigation or submit function appears inside a watcher callback; keeping local state in step with other local state is allowed.

## Why

A watcher fires for every cause (a reset, two automated changes in a row), so requests nobody asked for go out and nobody can tell which one answers a change.

## Per stack

- [TypeScript](./typescript.md)
