---
type: lookup-reference
title: 'retire-dont-erase.retire-instead-of-drop in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# retire-dont-erase.retire-instead-of-drop in Laravel

## The idea

A Pest test that reads migration sources; a PHPStan rule on `dropColumn`, `drop` and `dropIfExists` calls is the stricter form.

Existing migrations are baselined: list the files that predate the rule and exclude them.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
