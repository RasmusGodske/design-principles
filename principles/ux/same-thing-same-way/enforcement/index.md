---
type: index
title: Same Thing, Same Way — enforcement
description: How each rule of Same Thing, Same Way can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Same Thing, Same Way — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `same-thing-same-way.shared-components-only`: a lint fails raw building blocks (a plain button, field, table) anywhere outside the shared components.
- `same-thing-same-way.shared-layouts`: a script fails a page whose outermost frame is not one of the shared layouts.

## Needs review

- `same-thing-same-way.new-says-why`: when the catalogue of shared components or layouts grows, a reviewer holds the new entry against it; a script makes sure the entry names its closest existing one first.
- `same-thing-same-way.same-name`: a reviewer reads the changed pages beside pages of the same kind for the same act under different names.
- `same-thing-same-way.same-place`: a reviewer looks at pictures of the changed pages for actions outside the agreed place.

## Not worth enforcing

(none)
