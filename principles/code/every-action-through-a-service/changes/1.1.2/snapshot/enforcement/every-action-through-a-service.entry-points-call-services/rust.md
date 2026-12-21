---
type: lookup-reference
title: 'every-action-through-a-service.entry-points-call-services in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# every-action-through-a-service.entry-points-call-services in Rust

## The idea

A text check over `src/handlers`, `src/jobs` and `src/listeners`: no import from the model or database modules; only service modules. Fails with file:line.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
