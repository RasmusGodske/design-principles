---
type: binding-rule
title: On-behalf Services
description: Read when a person, token or agent triggers any action — why on-behalf services keep who-is-acting logic in one place, and how they mirror the services they guard.
---

# On-behalf Services

Part of [every action through a service](README.md); the why is in [acting on behalf](../acting-on-behalf/README.md).

## Why they exist

When someone does something (a person, a token, an agent), the code around that action has to know who they are: may they do it, what are their limits, who gets recorded. Without an on-behalf layer that logic has nowhere to live but the entry points, so it ends up spread over pages, API endpoints, tool endpoints and jobs, each with its own copy, and the copy someone forgets is the hole.

The on-behalf service gives it one place per action. Entry points stay empty: they hand over the actor and call one service. Adding a rule later (a new check, a limit, logging who did what) means changing that one service, and every way in gets it at once. Nearly every application with users needs this layer.

## The rules

1. **Any action an actor triggers goes through an on-behalf service**, whether it touches an entity (creating a car) or not (sending a mail for someone, starting an import).
2. **The codebase decides what the actor is.** A user, an actor abstraction with principal and performer, a tenant member: this principle does not prescribe it; the module or codebase defines what an on-behalf service receives, and uses it consistently.
3. **They mirror the services they guard, one per action**: `CarCreationOnBehalfService` in front of `CarCreationService`, `WelcomeMailSendingOnBehalfService` in front of `WelcomeMailSendingService`.
4. **Only where an actor acts.** If cars are only removed by a nightly job, there is a `CarDeletionService` and no on-behalf version. An on-behalf service exists exactly when a handler, tool or job acting for someone needs that action.
5. **They check, then delegate.** An on-behalf service asks the module's [authorization service](authorization-services.md) and the action's own `can_` check, returns the first refusal, passes the actor's limits down, and calls the service it guards. It never queries, writes or sends itself (the rule is owned by [acting on behalf](../acting-on-behalf/README.md): `acting-on-behalf.on-behalf-never-writes`, and that every entry point serving an actor calls one: `acting-on-behalf.actors-use-on-behalf`).

## Red flags

- An on-behalf service that queries, writes or sends itself.
- An on-behalf service for an action no actor performs.
- An entry point serving an actor that calls a base service directly.
