---
type: lookup-reference
title: 'component-packages.package-is-pure in TypeScript: not written yet'
description: 'No check of this rule has been built and proven in TypeScript yet; the idea only.'
status: not-written-yet
---

# component-packages.package-is-pure in TypeScript

## The idea

A suggestion for the shape of the check, not an implementation.

ESLint `no-restricted-imports` in the package's own config.

Leave out any `paths` alias to the application in the package's `tsconfig.json` and `vitest.config.ts`.

## Not written yet

No check of this shape has been built and proven in TypeScript yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
