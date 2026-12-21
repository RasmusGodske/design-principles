---
type: lookup-reference
title: 'acting-on-behalf.actor-passed-explicitly in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# acting-on-behalf.actor-passed-explicitly in Rust

## The idea

A small text check over the on-behalf folder, run in CI; fail with file:line.

A parser-based check (the `syn` crate) gives fewer false positives than a regex.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
