---
type: lookup-reference
title: 'failures-stay-contained.platform-keeps-room in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# failures-stay-contained.platform-keeps-room in Kubernetes

## The idea

Add up `requests` in the `ResourceQuota` of every space, and hold the sum against the size of the servers written in the same repository, less a part for the platform. Give the platform's own parts a `PriorityClass` above all others, and let a policy refuse that class inside the spaces.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
