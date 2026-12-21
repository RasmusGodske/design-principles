---
type: lookup-reference
title: 'deep-modules.modules-root-only in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# deep-modules.modules-root-only in Rust

## The idea

A test that walks src/ and looks for module-shaped folders outside src/modules/.

walk_dirs is a few lines of std::fs recursion, or the walkdir crate.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
