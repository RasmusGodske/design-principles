---
type: lookup-reference
title: 'logs-answer-questions.shared-details-only-for-logging in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# logs-answer-questions.shared-details-only-for-logging in Laravel

## The idea

The framework ships a context store: what is put in it is added to every log line and travels with queued jobs, which is what the rule on setting the shared details once asks for. An architecture test or a static analysis rule fails every read of that store outside the logging code, and every write outside the middleware and the job and command hooks where work starts.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
