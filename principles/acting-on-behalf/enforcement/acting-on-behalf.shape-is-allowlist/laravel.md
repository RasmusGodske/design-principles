---
type: lookup-reference
title: 'acting-on-behalf.shape-is-allowlist in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# acting-on-behalf.shape-is-allowlist in Laravel

## The idea

A PHPStan custom rule: a `Rule` on `ClassMethod` nodes inside the on-behalf namespace. Read the declared return type from the scope, and report if it is, or contains, a subtype of the base model class.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
