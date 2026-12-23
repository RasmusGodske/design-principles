---
type: lookup-reference
title: 'safe-maintenance-mode.switch-needs-no-restart in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# safe-maintenance-mode.switch-needs-no-restart in Laravel

## The idea

A test starts a worker, turns maintenance mode on from another process, queues a job, and expects it untouched. It also reads the configuration: the maintenance driver is one that every machine shares.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
