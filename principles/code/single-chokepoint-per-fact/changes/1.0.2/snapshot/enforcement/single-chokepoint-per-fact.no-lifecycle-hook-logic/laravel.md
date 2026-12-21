---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-lifecycle-hook-logic in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# single-chokepoint-per-fact.no-lifecycle-hook-logic in Laravel

## The idea

An architecture test against observers and boot hooks, plus a text check on the models.

A grep of the models for `static::creating`, `::deleting` and `$dispatchesEvents` catches the rest.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
