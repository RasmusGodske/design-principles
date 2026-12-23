---
type: lookup-reference
title: 'operators-can-look.looking-changes-nothing in Kubernetes: not written yet'
description: 'No guide to checking this rule in Kubernetes has been written yet; the idea only.'
status: not-written-yet
---

# operators-can-look.looking-changes-nothing in Kubernetes

## The idea

`kubectl auth can-i` as the read identity for a list of forbidden things, and one real attempt in an empty namespace. In the pull request, a check that refuses any verb but get, list and watch in the read role, and any right to exec, attach, port-forward or proxy to nodes and pods.

## Not written yet

There is no guide to copy yet. When a check of this shape has been built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
