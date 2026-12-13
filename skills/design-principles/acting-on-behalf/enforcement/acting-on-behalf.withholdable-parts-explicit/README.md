---
type: lookup-reference
title: 'acting-on-behalf.withholdable-parts-explicit: what it checks'
description: 'Each part an on-behalf service may withhold is an explicit argument to the base service, named for what it adds, with no default value.'
---

# acting-on-behalf.withholdable-parts-explicit

## What it checks

In base services, every parameter that adds an optional part (an "include" flag or a parts list) has no default value, so every caller states its choice.

## Why

Adding a part then forces every on-behalf service to decide who gets it; a part is never visible to everyone because nobody decided otherwise.
