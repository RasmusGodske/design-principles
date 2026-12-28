---
type: lookup-reference
title: 'failures-stay-contained.own-space in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# failures-stay-contained.own-space in Kubernetes

## The idea

Give each space a label with the name of its system, and each program one with the name of the system it belongs to. A program whose label differs from that of its space is reported. The question whether something is one system or two is left to the reviewer.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
