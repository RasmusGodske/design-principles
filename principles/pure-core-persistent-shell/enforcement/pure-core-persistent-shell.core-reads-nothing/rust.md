---
type: lookup-reference
title: 'pure-core-persistent-shell.core-reads-nothing in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# pure-core-persistent-shell.core-reads-nothing in Rust

## The idea

The core takes data and a trait object for anything impure, and the test passes a fake that panics.

If the core has no resolver parameter at all, the compiler already proves it.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
