---
type: lookup-reference
title: 'every-action-through-a-service.base-services-do-not-authorize: what it checks'
description: 'A base service does not decide whether the caller may act.'
---

# every-action-through-a-service.base-services-do-not-authorize

## What it checks

Base services do not import authorization services or the actor type for permission decisions.

## Why

Who may act is the on-behalf service's job; a base service that asks becomes unusable for jobs and migrations.
