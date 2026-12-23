---
type: lookup-reference
title: 'safe-maintenance-mode.one-switch-stops-all-writing in Laravel: not written yet'
description: 'No check of this rule has been built and proven in Laravel yet; the idea only.'
status: not-written-yet
---

# safe-maintenance-mode.one-switch-stops-all-writing in Laravel

## The idea

A feature test turns maintenance mode on, sends a changing request, puts a job on each queue and lets a worker look once, runs the scheduler, and compares the row counts before and after. The scheduled events marked to run in maintenance mode are listed, each with its reason.

## Not written yet

No check of this shape has been built and proven in Laravel yet, so there is no guide to copy, and the idea above is untested. When one is built and proven, replace this page with the full shape (see the writing guide: approaches, each with when to pick it, its trade-offs and a short sketch, then the pitfalls learned).
