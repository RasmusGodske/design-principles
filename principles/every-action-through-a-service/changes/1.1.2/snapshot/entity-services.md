---
type: binding-rule
title: Entity Services
description: Read when creating, changing, removing or reading stored things — every entity has a query, creation, update and deletion service, and more specific services stack on them.
---

# Entity Services

Part of [every action through a service](README.md).

1. **Every entity has four base services, one per action**, each in its own file, even before it has much to do:
   - `<Entity>QueryService` for reads, functions named after the question (`carsOwnedBy`, `countActive`), never one generic "find with filters";
   - `<Entity>CreationService`, the one place the entity is created;
   - `<Entity>UpdateService`, the one place it is changed;
   - `<Entity>DeletionService`, the one place it is removed, holding the "may this go?" check of [safe deletion](../safe-deletion/README.md) as `can_delete`, which `delete` always runs first and which returns an action check with its reason ([authorization services](authorization-services.md) has the shape).

   Reading and writing are never merged into one service, and neither are two writing actions.
2. **Base services do not decide whether the caller may act.** That is the on-behalf service's job. A base service may still need to know who is acting, for example to record every read and write in software that must be audited; whether it does is the service's own rule, stated in it.
3. **Purpose-specific services stack on the base ones and never write themselves.** A `ManualCarCreationService` and an `IntegrationCarCreationService` may each add their own steps, but both end in the one `CarCreationService`.
4. **The query service is the first expected to split.** When it starts answering questions for very different purposes, split it by purpose (`CarReportQueryService`).

## Red flags

- A service named after the entity alone (`CarService`) or a technical role (`CarWriter`, `CarRepository`).
- A service that both reads and writes, or both creates and updates.
- Code that creates, changes or removes an entity outside its creation, update or deletion service.
