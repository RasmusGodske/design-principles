---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-mirrors-the-service: what it checks'
description: 'There is one on-behalf service per guarded action, named after it, such as CarCreationOnBehalfService in front of CarCreationService.'
---

# every-action-through-a-service.on-behalf-mirrors-the-service

## What it checks

For every `<X>OnBehalfService` there is an `<X>Service`, and the on-behalf service depends on exactly that one.

## Why

Mirroring makes the guard findable from the service and the service findable from the guard.
