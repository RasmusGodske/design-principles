---
description: The rule for on-behalf services says one per entity and action, not one per action across entities.
bump: major
---

## What changed

`every-action-through-a-service.on-behalf-mirrors-the-service` said "one per guarded action"; it now says one per entity and action, named after both (an action on no entity gets one per action). The page that explains it says the same.

## Why

The wording allowed one on-behalf service to cover several entities. Each base service has its own on-behalf service, so a rule added for one entity cannot reach another by accident.

## How to migrate

A project that already has one on-behalf service in front of each base service changes nothing. One that groups several entities in a single on-behalf service splits it.

## How to enforce

No change to the check: every on-behalf class has a guarded service of the matching name.
