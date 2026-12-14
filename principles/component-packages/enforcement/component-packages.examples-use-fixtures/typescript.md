---
type: lookup-reference
title: 'component-packages.examples-use-fixtures in TypeScript: not written yet'
description: 'No check of this rule has been built and proven in TypeScript yet; the idea only.'
status: not-written-yet
---

# component-packages.examples-use-fixtures in TypeScript

## The idea

A suggestion for the shape of the check, not an implementation.

Mount each example with only the package's own stand-ins (for instance the stand-in link component), so any need for the application fails the render. A grep over the examples folder flags literal arrays of records that do not import a `*.fixtures` file.

## Not written yet

No check of this shape has been built and proven in TypeScript yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
