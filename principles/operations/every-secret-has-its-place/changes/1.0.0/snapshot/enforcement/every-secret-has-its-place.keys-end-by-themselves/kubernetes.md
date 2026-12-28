---
type: lookup-reference
title: 'every-secret-has-its-place.keys-end-by-themselves in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# every-secret-has-its-place.keys-end-by-themselves in Kubernetes

## The idea

Hand out tokens made with a duration (`kubectl create token --duration`), and make a new one on a schedule well before the old one ends. List the secrets of the type `kubernetes.io/service-account-token` and the client certificates that were signed: the first kind never ends, the second cannot be taken back.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
