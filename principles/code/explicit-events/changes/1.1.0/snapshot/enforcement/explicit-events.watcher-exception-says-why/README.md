---
type: lookup-reference
title: explicit-events.watcher-exception-says-why
description: The question a reviewer asks about the rule explicit-events.watcher-exception-says-why, and why it exists.
---

# explicit-events.watcher-exception-says-why

A watcher kept because no event exists to hang the work on says why, next to it.

## What it checks

A reviewer checks each watcher that survives is a URL or local-storage sync, an outside-library adapter, or carries a comment stating why no event exists.

## Why

A watcher with no stated reason cannot be told from one that should have been a handler.
