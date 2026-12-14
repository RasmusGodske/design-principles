---
description: The rule for on-behalf services says one per entity and action, matching the page and the principle it belongs to.
bump: patch
---

## What changed

`every-action-through-a-service.on-behalf-mirrors-the-service` said "one per guarded action"; it now says one per entity and action, as the page already did and as acting on behalf says.

## Why

The two principles worded it differently. A reader could take "per action" to allow one on-behalf service for several entities.

## How to migrate

Nothing for a project that already has one on-behalf service for each base service. One that groups several entities in a single on-behalf service splits it.

## How to enforce

No change to the check: every on-behalf class has a guarded service of the matching name.
