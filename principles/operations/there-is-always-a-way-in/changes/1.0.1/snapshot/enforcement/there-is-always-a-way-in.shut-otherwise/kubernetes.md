---
type: lookup-reference
title: 'there-is-always-a-way-in.shut-otherwise in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# there-is-always-a-way-in.shut-otherwise in Kubernetes

## The idea

Two parts. A job in the cluster removes every rule in the firewall that the way in has added and that is older than some hours. And a check from outside, which needs no key, tries the addresses of the cluster once a day and speaks up when one of them answers. The second also finds the day when the cluster was too broken to run the first. Look at every address: a load balancer may stand in front of the firewall and not behind it.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
