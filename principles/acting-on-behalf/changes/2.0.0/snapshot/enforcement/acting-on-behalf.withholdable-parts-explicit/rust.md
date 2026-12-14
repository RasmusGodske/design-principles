---
type: lookup-reference
title: 'acting-on-behalf.withholdable-parts-explicit in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# acting-on-behalf.withholdable-parts-explicit in Rust

## The idea

Make the parts a struct that does not implement `Default`, and prove with a compile-fail test (the `trybuild` crate) that a call which leaves a part unstated does not build.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
