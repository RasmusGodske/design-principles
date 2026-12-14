---
type: lookup-reference
title: 'explicit-events.no-watcher-requests in TypeScript: not written yet'
description: 'No check of this rule has been built and proven in TypeScript yet; the idea only.'
status: not-written-yet
---

# explicit-events.no-watcher-requests in TypeScript

## The idea

A suggestion for the shape of the check, not an implementation.

ESLint `no-restricted-syntax` with an esquery selector (the callee names are the project's request helpers).

Allowed exceptions (URL sync, local storage, outside library) carry an `eslint-disable-next-line` with the reason.

## Not written yet

No check of this shape has been built and proven in TypeScript yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
