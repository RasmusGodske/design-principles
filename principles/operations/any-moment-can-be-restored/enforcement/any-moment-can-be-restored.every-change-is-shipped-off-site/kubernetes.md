---
type: lookup-reference
title: 'any-moment-can-be-restored.every-change-is-shipped-off-site in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# any-moment-can-be-restored.every-change-is-shipped-off-site in Kubernetes

## The idea

An alert on the age of the last archived write-ahead log, and one when archiving fails. The database closes a log at a set interval also when little happens, so the age has a ceiling.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
