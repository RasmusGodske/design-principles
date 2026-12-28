---
type: lookup-reference
title: 'declared-and-reviewed.one-process-writes in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# declared-and-reviewed.one-process-writes in Kubernetes

## The idea

List every role that allows create, update, patch or delete, and who it is given to. Only the process that applies the repository, and the controllers of the system itself, may be on it. The role comes from the repository like the rest.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
