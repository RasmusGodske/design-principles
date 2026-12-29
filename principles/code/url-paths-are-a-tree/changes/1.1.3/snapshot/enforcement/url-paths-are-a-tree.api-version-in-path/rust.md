---
type: lookup-reference
title: 'url-paths-are-a-tree.api-version-in-path in Rust: not written yet'
description: 'No check of this rule has been built and proven in Rust yet; the idea only.'
status: not-written-yet
---

# url-paths-are-a-tree.api-version-in-path in Rust

## The idea

Take the route table and require every path under the public API prefix to match a version segment right after the prefix. Paths that an external protocol fixes (the OAuth endpoints, the MCP endpoint) cannot carry a version: list them as exceptions, with the reason beside each.

## Not written yet

No check of this shape has been built and proven in Rust yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
