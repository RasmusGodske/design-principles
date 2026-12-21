---
type: binding-rule
title: Laravel framework examples for Explicit Events
description: No Eloquent model events or observers for business logic; the controller or on-behalf service calls the work explicitly.
---

# Laravel framework examples for Explicit Events

- **No Eloquent model events or observers for business logic** (`creating`, `saved`, `Model::observe(...)`, `#[ObservedBy]`). The controller, or the on-behalf service behind it, calls the one service method that sends, bills or syncs.
- **Model events stay for what must hold for every write of that model**, whoever made it: a guard, a derived column, an audit stamp.
- **Events and listeners are fine** for telling *other modules* that something happened ([deep modules](../../../deep-modules/directories.md), published events): the owning service fires the event as the last step of its own explicit work; the event is not what starts the work.
- A feature test can assert it: no class in the modules root registers an observer for a business model (an architecture test on `Model::observe` and `ObservedBy` usage).
