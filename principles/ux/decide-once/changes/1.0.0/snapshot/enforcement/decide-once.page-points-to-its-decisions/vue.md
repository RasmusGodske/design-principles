---
type: lookup-reference
title: 'decide-once.page-points-to-its-decisions in Vue: not written yet'
description: 'No check of this rule has been built and proven in Vue yet; the idea only.'
status: not-written-yet
---

# decide-once.page-points-to-its-decisions in Vue

## The idea

The page's keys stand in the comment that holds its purpose, under a fixed heading, and a script reads them there and looks each one up. A shared component that is the answer to a question takes the situation as a property it can't be used without. Its type is made from the list and holds only the situations that this component is the answer to, so a wrong or misspelt key fails the type check.

## Not written yet

No check of this shape has been built and proven in Vue yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
