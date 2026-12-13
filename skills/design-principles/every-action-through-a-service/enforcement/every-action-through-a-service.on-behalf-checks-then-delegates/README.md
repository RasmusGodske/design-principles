---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-checks-then-delegates: what it checks'
description: 'An on-behalf service asks the authorization service and the action''s own check, returns the first refusal, passes the limits down, and calls the guarded service; it never queries, writes or sends itself.'
---

# every-action-through-a-service.on-behalf-checks-then-delegates

## What it checks

On-behalf services depend on the authorization service, the guarded service and the action check type, and nothing that reads, writes or sends.

## Why

An on-behalf service that does the work itself is skipped by everything that calls the guarded service directly.
