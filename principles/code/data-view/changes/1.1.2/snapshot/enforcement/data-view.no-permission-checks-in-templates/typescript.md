---
type: lookup-reference
title: 'data-view.no-permission-checks-in-templates in TypeScript: not written yet'
description: 'No check of this rule has been built and proven in TypeScript yet; the idea only.'
status: not-written-yet
---

# data-view.no-permission-checks-in-templates in TypeScript

## The idea

An ESLint `no-restricted-syntax` entry over the components folder, selecting member access on the actor or its role (for example `MemberExpression[property.name=/^(role|isAdmin|permissions?)$/]`), reported with a message pointing at the on-behalf service.

## Not written yet

No check of this shape has been built and proven in TypeScript yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
