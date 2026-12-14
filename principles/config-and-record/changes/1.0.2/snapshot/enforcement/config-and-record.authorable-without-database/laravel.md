---
type: lookup-reference
title: 'config-and-record.authorable-without-database in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# config-and-record.authorable-without-database in Laravel

## The idea

A plain unit test that deliberately does not boot the application, so any database access fails loudly.

In `tests/Pest.php`, bind only the framework-booting `TestCase` to feature folders (`pest()->extend(Tests\TestCase::class)->in('Feature')`) and leave `tests/Authoring` unbound.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
