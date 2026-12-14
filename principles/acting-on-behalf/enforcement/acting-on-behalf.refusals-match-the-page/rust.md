---
type: lookup-reference
title: 'acting-on-behalf.refusals-match-the-page in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# acting-on-behalf.refusals-match-the-page in Rust

## The idea

A table test over the router in process: for each (actor, action) pair whose action list says absent, send the request directly and assert the status and an empty detail; for blocked pairs, assert the response carries the stable reason code the action list carried.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
