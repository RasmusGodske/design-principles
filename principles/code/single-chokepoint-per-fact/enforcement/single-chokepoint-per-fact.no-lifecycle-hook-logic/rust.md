---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-lifecycle-hook-logic in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# single-chokepoint-per-fact.no-lifecycle-hook-logic in Rust

## The idea

A text check over the persistence module: no trigger-like callbacks registered on the models, and a migration check that rejects database triggers (`CREATE TRIGGER`) in the schema files.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
