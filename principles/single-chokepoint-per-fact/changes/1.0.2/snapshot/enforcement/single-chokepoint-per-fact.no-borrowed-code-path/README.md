---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-borrowed-code-path: what it checks'
description: 'One channel''s events never pretend to be another channel''s in order to reuse its code path.'
---

# single-chokepoint-per-fact.no-borrowed-code-path

## What it checks

Does a channel fabricate the shape of another channel's input to reach its handler, instead of sharing an honest common function?

## Why

The disguise couples the channels and hides which one a record really came from.
