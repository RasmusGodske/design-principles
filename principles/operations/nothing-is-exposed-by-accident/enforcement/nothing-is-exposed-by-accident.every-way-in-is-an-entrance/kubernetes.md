---
type: lookup-reference
title: 'nothing-is-exposed-by-accident.every-way-in-is-an-entrance in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# nothing-is-exposed-by-accident.every-way-in-is-an-entrance in Kubernetes

## The idea

List every `Ingress`, `HTTPRoute`, and every `Service` of the types `LoadBalancer` and `NodePort` on the cluster, inside the spaces too, and compare them with the entrances in the repository. Better still, let a policy refuse them from everybody but the process that makes them from the list. Then print the list as one page.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
