---
type: lookup-reference
title: 'nothing-is-exposed-by-accident.check-stands-in-front in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# nothing-is-exposed-by-accident.check-stands-in-front in Kubernetes

## The idea

Look at the network policy of the system: only the door may call it, apart from the systems that are described. Send a request with a false name in the header to the door, and see that the door throws it away.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
