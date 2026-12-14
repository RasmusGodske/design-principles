---
type: lookup-reference
title: 'explicit-events.no-model-events-for-business-work in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# explicit-events.no-model-events-for-business-work in Laravel

## The idea

A suggestion for the shape of the check, not an implementation.

A test over the source tree (the paths and the allowed list are the project's own).

`creating`, `saved` and similar hooks on a model need the same grep, with the guard and derived-column cases on an allow list.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
