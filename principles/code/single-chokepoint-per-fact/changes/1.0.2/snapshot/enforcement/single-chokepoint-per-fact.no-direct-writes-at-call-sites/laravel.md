---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-direct-writes-at-call-sites in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# single-chokepoint-per-fact.no-direct-writes-at-call-sites in Laravel

## The idea

A PHPStan rule (or a Rector-style scan) for write calls on model types outside the owning service namespace.

Stricter: a base model class whose models refuse to save unless the write started in their owning service, with a loud, named escape hatch for seeding and tests.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
