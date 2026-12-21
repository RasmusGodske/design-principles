---
type: lookup-reference
title: 'every-action-through-a-service.four-base-services: what it checks'
description: 'Every entity has a query, a creation, an update and a deletion service, each in its own file.'
---

# every-action-through-a-service.four-base-services

## What it checks

For each entity there are four files, one per action, named `<Entity>QueryService`, `<Entity>CreationService`, `<Entity>UpdateService` and `<Entity>DeletionService`.

## Why

One service per action gives each action one place, even before it has much to do.
