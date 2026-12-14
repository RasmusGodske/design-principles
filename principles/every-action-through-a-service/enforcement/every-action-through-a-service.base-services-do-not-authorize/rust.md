---
type: lookup-reference
title: 'every-action-through-a-service.base-services-do-not-authorize in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# every-action-through-a-service.base-services-do-not-authorize in Rust

## The idea

A text check over the base-service folder: no import of the authorization module and no call to a function named `may_*`. A base service that records the actor for audit may take it as a parameter; it just never decides on it.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
