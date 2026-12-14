---
type: lookup-reference
title: 'url-paths-are-a-tree.lowercase-hyphen-paths in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# url-paths-are-a-tree.lowercase-hyphen-paths in Rust

## The idea

The same pattern (`^[a-z0-9]+(-[a-z0-9]+)*$` on each fixed segment) over the route table or over the path string literals in `src/routes/`.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
