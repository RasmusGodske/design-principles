---
type: lookup-reference
title: 'dont-trust-your-host.other-end-proves-itself in Kubernetes: not written yet'
description: 'No check of this rule has been built and proven in Kubernetes yet; the idea only.'
status: not-written-yet
---

# dont-trust-your-host.other-end-proves-itself in Kubernetes

## The idea

Search the rendered files for the settings that turn the check off (`insecureSkipVerify`, `sslmode=require` where `verify-full` was meant, and their relatives). To try it for real, let the database's name lead to another server for a minute, on a copy, and see that the program refuses.

## Not written yet

No check of this shape has been built and proven in Kubernetes yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
