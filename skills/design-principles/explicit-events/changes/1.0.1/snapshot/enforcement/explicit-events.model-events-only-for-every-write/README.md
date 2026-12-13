---
type: lookup-reference
title: explicit-events.model-events-only-for-every-write
description: The question a reviewer asks about the rule explicit-events.model-events-only-for-every-write, and why it exists.
---

# explicit-events.model-events-only-for-every-write

A model event holds only what must be true for every write of that model, whoever made it.

## What it checks

A reviewer checks each remaining model event is a guard, a derived column or an audit stamp.

## Why

Anything else should be started by a caller, where the work is visible.
