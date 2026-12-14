---
type: lookup-reference
title: 'every-action-through-a-service.one-authorization-service-per-module: what it checks'
description: 'Each module has one authorization service, named after the module and called explicitly.'
---

# every-action-through-a-service.one-authorization-service-per-module

## What it checks

Each module has exactly one `<Module>AuthorizationService`, and no framework discovery or gate is used to hold access rules.

## Why

Spread over pages, endpoints and tools every copy drifts; in one service a reviewer reads a module's access rules in one file.
