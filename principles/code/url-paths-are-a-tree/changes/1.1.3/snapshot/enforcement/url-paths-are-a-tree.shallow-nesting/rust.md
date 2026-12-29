---
type: lookup-reference
title: 'url-paths-are-a-tree.shallow-nesting in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# url-paths-are-a-tree.shallow-nesting in Rust

## The idea

The same check over the route table: a path with two `{...}` parameters passes only when every parameter after the first starts with `scoped_`.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
