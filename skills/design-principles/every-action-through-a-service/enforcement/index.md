---
type: lookup-reference
title: 'Every Action Through a Service: enforcement'
description: 'How each rule of every action through a service can be enforced: what is easy to check mechanically, what needs a reviewer, what is not worth enforcing.'
---

# Every Action Through a Service — enforcement

These are suggestions, never implementations: the shape of a check, in the stacks that have a guide. A project picks what fits and writes its own.

## Easy to check mechanically

- `every-action-through-a-service.entry-points-call-services`: entry-point layers may not import models or database access.
- `every-action-through-a-service.names-say-what-service-provides`: service class names are checked against a banned list and a required suffix pattern.
- `every-action-through-a-service.four-base-services`: every entity folder has the four named services in separate files.
- `every-action-through-a-service.reading-and-writing-never-merged`: query services import no writing calls and writing services expose no reads.
- `every-action-through-a-service.base-services-do-not-authorize`: base services do not use authorization services.
- `every-action-through-a-service.actor-actions-through-on-behalf`: entry points serving an actor may not import base or action services directly.
- `every-action-through-a-service.on-behalf-mirrors-the-service`: every on-behalf class has a guarded service of the matching name.
- `every-action-through-a-service.on-behalf-checks-then-delegates`: on-behalf services import only the guarded service, authorization and the action check type.
- `every-action-through-a-service.one-authorization-service-per-module`: each module folder has exactly one authorization service.
- `every-action-through-a-service.scope-in-the-name`: function names in authorization services are matched against the scope pattern.
- `every-action-through-a-service.checks-return-action-check`: return types of may and can functions must be the action check type.
- `every-action-through-a-service.refusal-reasons-in-one-enum-per-module`: each module has exactly one refusal-reason type and refusals are built only from it.
- `every-action-through-a-service.authorization-never-checks-sign-in`: authorization services do not call sign-in checks.
- `every-action-through-a-service.action-services-use-entity-services`: action services import no models or database access.

## Needs review

- `every-action-through-a-service.on-behalf-returns-first-refusal`: a reviewer checks the on-behalf service asks authorization first and the action's own check second.
- `every-action-through-a-service.and-test`: a reviewer says what the service provides out loud.
- `every-action-through-a-service.siblings-say-when`: a reviewer reads the descriptions of sibling services.
- `every-action-through-a-service.one-action-one-place`: a reviewer follows each purpose-specific service to the one that acts.
- `every-action-through-a-service.query-functions-named-for-the-question`: a reviewer looks for generic find-with-filters methods.
- `every-action-through-a-service.deletion-checks-can-delete-first`: a reviewer checks the deletion service runs its own check before deleting.
- `every-action-through-a-service.on-behalf-only-where-an-actor-acts`: a reviewer asks who calls each on-behalf service.
- `every-action-through-a-service.actor-type-defined-once`: a reviewer checks every on-behalf service takes the same actor type.
- `every-action-through-a-service.authorization-asks-only-about-the-person`: a reviewer applies the "would it hold if no person were involved" test.
- `every-action-through-a-service.business-rules-in-the-action-service`: a reviewer checks business rules sit in the action's service and run first.
- `every-action-through-a-service.on-behalf-combines-both-checks`: a reviewer checks the interface reads the same combined check the action uses.
- `every-action-through-a-service.action-check-defined-once`: a reviewer checks there is one action check type.
- `every-action-through-a-service.calculations-stay-pure`: a reviewer checks calculation services do not persist.

## Not worth enforcing
