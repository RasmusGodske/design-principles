---
type: binding-rule
title: Action Services
description: Read for actions that are not about one stored entity — sending, calculating, triggering, importing: one service per action, named after it.
---

# Action Services

Part of [every action through a service](README.md).

1. **One service per action, named after it**: `WelcomeMailSendingService`, `InvoiceTotalCalculationService`, `CustomerImportService`.
2. **It may use entity services, never bypass them.** An import that creates cars calls `CarCreationService` (or a purpose-specific service on it); it never writes the cars itself.
3. **A calculation stays pure where it can** ([pure core, persistent shell](../pure-core-persistent-shell/README.md)): it returns data, and the caller decides what to store.
4. **When an actor triggers it, it gets an on-behalf service** like any other action ([on-behalf services](on-behalf-services.md)).

## Red flags

- An action that has no service of its own and lives inside a handler, job or listener.
- An action service that writes an entity directly instead of calling its entity service.
