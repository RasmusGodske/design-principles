---
type: lookup-reference
title: 'safe-deletion.one-dependency-check in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# safe-deletion.one-dependency-check in Laravel

## The idea

A small test that fails when a deletion call appears outside the removal services. It is a heuristic, so keep an allowlist for deliberate cases.

A PHPStan rule on `MethodCall` nodes named `delete` or `forceDelete` whose caller type is a model, allowed only in the removal namespace, is the stricter form.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
