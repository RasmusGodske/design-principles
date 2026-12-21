---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-checks-then-delegates: what it checks'
description: 'An on-behalf service only checks and delegates: it never queries, writes or sends anything itself.'
---

# every-action-through-a-service.on-behalf-checks-then-delegates

## What it checks

On-behalf services depend on the authorization service, the guarded service and the action check type, and nothing that reads, writes or sends.

## Why

An on-behalf service that does the work itself is skipped by everything that calls the guarded service directly.
