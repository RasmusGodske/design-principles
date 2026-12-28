---
type: lookup-reference
title: 'failures-stay-contained.walls-come-with-the-space in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# failures-stay-contained.walls-come-with-the-space in Kubernetes

## The idea

Render everything the repository leads to, and for each `Namespace` with the label of a space look for its `NetworkPolicy`, `ResourceQuota` and `LimitRange`, and for the label that restricts its pods. A namespace that is neither a space nor on the short list of the platform's own fails.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
