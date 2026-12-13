---
type: lookup-reference
title: 'URL Paths Are a Tree: enforcement'
description: 'How each rule of url paths are a tree can be enforced: what is easy to check mechanically, what needs a reviewer, what is not worth enforcing.'
---

# URL Paths Are a Tree — enforcement

These are suggestions, never implementations: the shape of a check, in the stacks that have a guide. A project picks what fits and writes its own.

## Easy to check mechanically

- `url-paths-are-a-tree.every-route-named`: a script lists the registered routes and fails on one without a name.
- `url-paths-are-a-tree.paths-start-with-area`: the route list is compared with the declared area prefixes.
- `url-paths-are-a-tree.only-access-segments-under-area`: the second path segment of each route must be an allowed access segment.
- `url-paths-are-a-tree.uniform-middleware-per-prefix`: a route-list test compares each route's middleware with its prefix's.
- `url-paths-are-a-tree.middleware-applied-only-at-prefix`: a search for middleware and prefix calls outside the group barrel.
- `url-paths-are-a-tree.no-middleware-opt-out`: a search for middleware exclusion anywhere in the source.
- `url-paths-are-a-tree.plural-rest-resources`: resource routes are matched against the plural REST shape.
- `url-paths-are-a-tree.get-only-reads`: GET handlers are checked for use of writing services.
- `url-paths-are-a-tree.no-mixed-levels`: sibling routes at one level are compared for fixed words beside a parameter.
- `url-paths-are-a-tree.shallow-nesting`: paths with two parameters must carry a scoped-id marker.
- `url-paths-are-a-tree.lowercase-hyphen-paths`: a pattern check over every path.
- `url-paths-are-a-tree.named-routes-no-written-paths`: unnamed routes fail a route-list test and written-out paths fail a lint rule.
- `url-paths-are-a-tree.api-version-in-path`: routes in the public API area must start with a version segment.

## Needs review

- `url-paths-are-a-tree.segments-warranted`: a reviewer asks what behaviour the new segment gives that the old ones cannot.
- `url-paths-are-a-tree.scoped-id-justified`: a reviewer checks the child's id is not already unique.

## Not worth enforcing
