---
type: lookup-reference
title: 'every-action-through-a-service.names-say-what-service-provides in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# every-action-through-a-service.names-say-what-service-provides in Rust

## The idea

A file-name check over the services folder: names must match `*_creation`, `*_update`, `*_deletion`, `*_query`, `*_on_behalf` or an action word; `manager`, `helper`, `util` and a bare `<entity>` fail.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
