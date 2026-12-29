---
type: lookup-reference
title: 'dont-trust-your-host.disks-are-encrypted in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# dont-trust-your-host.disks-are-encrypted in Kubernetes

## The idea

In the pull request: every storage class names a key, and a claim that asks for another class is refused. On the cluster: list the block devices on every machine and look for one that is mounted and does not lie on an encrypted layer. To try it, make one volume without a key and see it found.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
