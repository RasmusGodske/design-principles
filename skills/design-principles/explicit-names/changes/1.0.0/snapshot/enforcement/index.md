---
type: lookup-reference
title: Explicit Names — enforcement
description: Every rule of explicit names sorted by how it can be enforced: easy to check mechanically, needs review, or not worth enforcing.
---

# Explicit Names — enforcement

These are suggestions, never implementations: the shape of a check, in a few lines, for a project to adapt. Nothing here is run for you.

## Easy to check mechanically

- `explicit-names.variable-named-after-type`: a naming tool in advisory mode that reports names which do not match their type.
- `explicit-names.method-starts-with-verb`: a lint that method names begin with one of an agreed verb list.
- `explicit-names.boolean-prefix`: a lint on boolean-returning methods and boolean variables.
- `explicit-names.no-abbreviations`: a deny list of the abbreviations a team has actually seen.

## Needs review

- `explicit-names.role-before-type`: look for `employee` and `employee2`, or a role alone without the type.
- `explicit-names.declared-type-not-concrete`: a parameter typed by an interface is named for the interface.
- `explicit-names.collection-named-for-contents`: `pendingExpenses`, not `list` or `results`.
- `explicit-names.plural-only-for-collections`: a plural noun on a single object is a misreading waiting to happen.
- `explicit-names.consistent-verbs`: `get` returns one, `list` returns several, `build` assembles without storing, `create`, `update` and `remove` change stored data.

## Not worth enforcing

None.
