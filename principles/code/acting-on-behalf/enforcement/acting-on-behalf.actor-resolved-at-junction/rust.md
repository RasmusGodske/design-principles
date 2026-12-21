---
type: lookup-reference
title: 'acting-on-behalf.actor-resolved-at-junction in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# acting-on-behalf.actor-resolved-at-junction in Rust

## The idea

A text check: the words for session, header and token readers may appear only under the authentication module; a second check over the registered routes asserts every group that serves an actor has the resolving layer. Handlers that need the actor declare it as a parameter; a handler behind a public group that declares it fails the check.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
