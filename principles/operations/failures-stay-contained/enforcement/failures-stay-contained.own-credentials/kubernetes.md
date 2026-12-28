---
type: lookup-reference
title: 'failures-stay-contained.own-credentials in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# failures-stay-contained.own-credentials in Kubernetes

## The idea

The test that tries the walls does the part inside the cluster already: with one space's own identity it reads a secret in the other and must be refused. The part outside is missing: a secret store with one area for each system, and a test that asks for another area's secret with this system's key.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
