---
type: lookup-reference
title: 'url-paths-are-a-tree.plural-rest-resources in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# url-paths-are-a-tree.plural-rest-resources in Laravel

## The idea

Use `Route::resource`/`apiResource` for resources and have a route-list test fail on a hand-written resource path whose resource segment is singular (compare against a plural inflector such as `Str::plural`).

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
