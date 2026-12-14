---
type: lookup-reference
title: 'url-paths-are-a-tree.get-only-reads in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# url-paths-are-a-tree.get-only-reads in Rust

## The idea

From the route table take each GET handler, then parse its body with a real parser (a word in a comment or a string is not a call) and fail when it calls a creation, update or deletion service. A text check on the handler's source gives false alarms and misses a call made through a helper, so follow the calls one level into the module's own functions.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
