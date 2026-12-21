---
type: lookup-reference
title: 'acting-on-behalf.actors-use-on-behalf in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# acting-on-behalf.actors-use-on-behalf in Rust

## The idea

A text check over `src/handlers`, `src/jobs` and `src/commands`: any import from the base-service folder fails unless the file is listed in an allowlist file whose every entry carries a reason.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
