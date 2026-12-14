---
type: lookup-reference
title: 'url-paths-are-a-tree.api-version-in-path in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# url-paths-are-a-tree.api-version-in-path in Laravel

## The idea

Walk the registered routes and require every path under the public API prefix to carry a version segment (`v1`, `v2`) right after the prefix. Paths that an external protocol fixes (the OAuth endpoints, the MCP endpoint) cannot carry a version: they are a short, commented list of exceptions, not a reason to skip the check.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
