---
type: lookup-reference
title: 'dont-trust-your-host.copies-are-encrypted in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# dont-trust-your-host.copies-are-encrypted in Kubernetes

## The idea

Plant a row with a word that is found nowhere else. After the next backup, let a job with only read access to the bucket fetch the newest files, unpack them and search for the word. Search the log files that are shipped as well: they are copies too.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
