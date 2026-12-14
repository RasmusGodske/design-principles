---
type: lookup-reference
title: 'deep-modules.modules-root-only in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# deep-modules.modules-root-only in Laravel

## The idea

The rule's own check, as the README says: Walks the source tree and fails on any directory that has the shape of a module (a README next to a public-surface folder) and sits outside the modules root. Code that pre-dates the convention has no public surface, so it is not flagged.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
