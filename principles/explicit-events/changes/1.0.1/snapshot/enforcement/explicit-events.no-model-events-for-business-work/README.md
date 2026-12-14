---
type: lookup-reference
title: explicit-events.no-model-events-for-business-work
description: What a mechanical check of the rule explicit-events.no-model-events-for-business-work, and why it exists.
---

# explicit-events.no-model-events-for-business-work

No model event or observer sends, bills or syncs; the caller invokes that work explicitly.

## What it checks

No business model registers an observer or a model-event callback that performs work beyond its own record.

## Why

Work hidden in a model event runs for every cause and is invisible at the call site.

## Per stack

- [Laravel](./laravel.md)
