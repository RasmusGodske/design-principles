---
type: lookup-reference
title: 'acting-on-behalf.withholdable-parts-explicit in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# acting-on-behalf.withholdable-parts-explicit in Laravel

## The idea

A PHPStan rule on `ClassMethod` nodes in base services: for each parameter whose name starts with `include`, report when `$param->default !== null`. Alternatively a small script over the PHP-Parser AST doing the same.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
