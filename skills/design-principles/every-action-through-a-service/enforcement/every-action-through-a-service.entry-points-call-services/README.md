---
type: lookup-reference
title: 'every-action-through-a-service.entry-points-call-services: what it checks'
description: 'Handlers, commands, tool endpoints, jobs and listeners call a service and never create, change, remove or read stored things themselves.'
---

# every-action-through-a-service.entry-points-call-services

## What it checks

Entry-point code depends on services only; it imports no stored-record class, database access or outbound client.

## Why

When an action always ends in one service, a lock, an event or a new check is added once for every caller.
