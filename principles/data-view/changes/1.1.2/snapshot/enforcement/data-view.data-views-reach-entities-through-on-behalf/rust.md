---
type: lookup-reference
title: 'data-view.data-views-reach-entities-through-on-behalf in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# data-view.data-views-reach-entities-through-on-behalf in Rust

## The idea

A dependency rule over the module graph (a text check on imports): a data-view file may import from `on_behalf` and `data` folders of any module, never from `base`, `entity` or `db`.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
