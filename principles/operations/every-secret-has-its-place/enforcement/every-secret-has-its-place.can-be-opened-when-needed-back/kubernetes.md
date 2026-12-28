---
type: lookup-reference
title: 'every-secret-has-its-place.can-be-opened-when-needed-back in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# every-secret-has-its-place.can-be-opened-when-needed-back in Kubernetes

## The idea

The rebuild from nothing is the real test: a system built again from the repository, the store and the copies of the data must be able to read what was scrambled before. As a small check until then, let every secret that is made inside carry a line that says why it can be lost, and fail on one without it.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
