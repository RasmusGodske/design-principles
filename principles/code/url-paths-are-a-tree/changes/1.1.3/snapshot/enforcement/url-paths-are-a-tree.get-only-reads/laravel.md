---
type: lookup-reference
title: 'url-paths-are-a-tree.get-only-reads in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# url-paths-are-a-tree.get-only-reads in Laravel

## The idea

Take every route registered for GET, resolve its controller method, and fail when that method calls a creation, update or deletion service. A static-analysis rule that knows the types is more reliable than a search of the method body for class names, which gives false alarms.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
