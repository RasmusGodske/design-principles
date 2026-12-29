---
type: lookup-reference
title: 'dont-trust-your-host.traffic-is-encrypted in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# dont-trust-your-host.traffic-is-encrypted in Kubernetes

## The idea

Many network layers can encrypt everything between the nodes with one setting. Put two pods on two nodes, send a known word over plain HTTP, and run `tcpdump` on the node's own network card. First run it with the encryption off and see the word: otherwise the check may be listening in the wrong place. Then look at what the nodes send themselves, which often needs a setting of its own.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
