---
type: lookup-reference
title: 'dont-trust-your-host.key-lies-apart in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# dont-trust-your-host.key-lies-apart in Kubernetes

## The idea

Draw it once: the key of a volume is a `Secret`, a `Secret` lies in the cluster's own database, and that lies on a disk of the control plane. Is that disk encrypted, and with what? Follow each key until it ends at something outside the host, or at a limit that is written down.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
