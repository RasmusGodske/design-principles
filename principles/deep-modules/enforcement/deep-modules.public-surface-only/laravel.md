---
type: lookup-reference
title: 'deep-modules.public-surface-only in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# deep-modules.public-surface-only in Laravel

## The idea

A Pest architecture test per module: its internal folders may be used only inside the module. Deptrac layers with a ruleset express the same.

A child module’s namespace sits inside its parent’s, so this allowance alone lets a parent reach a child’s internals; add one more expectation per child that lists only the child’s own namespace.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
