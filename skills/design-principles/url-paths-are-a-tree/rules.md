---
type: lookup-reference
title: 'URL Paths Are a Tree: rules'
description: 'Every rule of url paths are a tree as one checkable statement with its stable key.'
---

# URL Paths Are a Tree — rules

## Rules

- `url-paths-are-a-tree.paths-start-with-area`: Every path starts with the prefix of one declared area.
- `url-paths-are-a-tree.only-access-segments-under-area`: Directly under an area sit only access segments, never features.
- `url-paths-are-a-tree.uniform-middleware-per-prefix`: Every route under a prefix has the same middleware, none missing and none extra.
- `url-paths-are-a-tree.middleware-applied-only-at-prefix`: Middleware and prefixes are set only in the one routes file that nests the groups, never on a single route and never inside a module.
- `url-paths-are-a-tree.no-middleware-opt-out`: No route removes what a parent prefix added.
- `url-paths-are-a-tree.plural-rest-resources`: Resource paths are plural and follow the list, create, show and edit shape.
- `url-paths-are-a-tree.get-only-reads`: A GET handler never creates, changes or deletes anything.
- `url-paths-are-a-tree.no-mixed-levels`: No level of a path mixes fixed words and parameters, except the word `create` beside an id.
- `url-paths-are-a-tree.shallow-nesting`: A path nests a child under its parent only to list or create children, and a path with two parameters is marked as using a scoped id.
- `url-paths-are-a-tree.lowercase-hyphen-paths`: Paths are lowercase words joined with hyphens.
- `url-paths-are-a-tree.named-routes-no-written-paths`: Every route has a name, and the interface builds paths with generated helpers and never writes them out.
- `url-paths-are-a-tree.api-version-in-path`: A public API carries its version in the path.
- `url-paths-are-a-tree.segments-warranted`: A new area or a new access segment is added only when behaviour truly differs for everything below it.
- `url-paths-are-a-tree.scoped-id-justified`: A child is addressed through its parent only when its id means something only inside the parent.

## Retired
