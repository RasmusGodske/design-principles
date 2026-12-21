---
type: lookup-reference
title: 'data-view.handler-is-one-line in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# data-view.handler-is-one-line in Rust

## The idea

A text check over `src/handlers`: each handler function body is one expression whose callee ends in the data-view name suffix; any `if`, `match` or second `.await` fails with file:line.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
