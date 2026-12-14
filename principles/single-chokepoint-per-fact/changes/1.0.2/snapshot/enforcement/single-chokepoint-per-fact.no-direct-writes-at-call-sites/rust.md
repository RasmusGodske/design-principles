---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-direct-writes-at-call-sites in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# single-chokepoint-per-fact.no-direct-writes-at-call-sites in Rust

## The idea

Make writing functions private to the owning module (`pub(super)` or a crate-private table type), so a call elsewhere does not compile. A text check backs it up: write statements (`insert`, `update`, `delete`) only in files under the entity's creation, update or deletion services.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
