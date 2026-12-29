---
type: lookup-reference
title: 'dont-trust-your-host.inside-is-no-permission in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# dont-trust-your-host.inside-is-no-permission in Kubernetes

## The idea

Start a pod that has no credentials in a space of its own that may reach the services. Ask the cluster for the list of services, call each port, and compare what answers with the list of what may. A new service that asks for nothing is found the same day.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
