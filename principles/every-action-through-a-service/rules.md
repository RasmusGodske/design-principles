---
type: lookup-reference
title: 'Every Action Through a Service: rules'
description: 'Every rule of every action through a service as one checkable statement with its stable key.'
---

# Every Action Through a Service — rules

## Rules

- `every-action-through-a-service.entry-points-call-services`: Handlers, commands, tool endpoints, jobs and listeners call a service and never act on stored things themselves.
- `every-action-through-a-service.names-say-what-service-provides`: A service's name says what it provides, never a catch-all such as Manager, Helper or Util.
- `every-action-through-a-service.and-test`: What a service provides can be said without the word "and".
- `every-action-through-a-service.siblings-say-when`: When two services offer kinds of the same action, each one's description says when to choose it over the other.
- `every-action-through-a-service.one-action-one-place`: Every purpose-specific service ends in the one service that performs the action.
- `every-action-through-a-service.four-base-services`: Every entity has a query, a creation, an update and a deletion service, each in its own file.
- `every-action-through-a-service.reading-and-writing-never-merged`: A service performs one kind of action: it reads or it creates or it updates or it deletes.
- `every-action-through-a-service.query-functions-named-for-the-question`: Query service functions are named after the question they answer, never a generic "find with filters".
- `every-action-through-a-service.deletion-checks-can-delete-first`: The deletion service holds its "may this go" check as an action check that the deletion always runs first.
- `every-action-through-a-service.base-services-do-not-authorize`: A base service does not decide whether the caller may act.
- `every-action-through-a-service.on-behalf-mirrors-the-service`: There is one on-behalf service per entity and action, named after both (an action on no entity, one per action), such as CarCreationOnBehalfService in front of CarCreationService.
- `every-action-through-a-service.on-behalf-only-where-an-actor-acts`: An on-behalf service exists exactly when a handler, tool or job acting for someone needs that action.
- `every-action-through-a-service.actor-type-defined-once`: Every on-behalf service receives the one type the codebase defines for an actor.
- `every-action-through-a-service.one-authorization-service-per-module`: Each module has one authorization service, named after the module and called explicitly.
- `every-action-through-a-service.scope-in-the-name`: Authorization functions are named `may_<verb>_any_<thing>` for a kind of action or `may_<verb>_this_<thing>` for one record.
- `every-action-through-a-service.checks-return-action-check`: Every authorization and business-rule check returns an action check, never a boolean.
- `every-action-through-a-service.refusal-reasons-in-one-enum-per-module`: Each module keeps its refusal reasons in one enum, each with a stable key and a human message.
- `every-action-through-a-service.authorization-asks-only-about-the-person`: An authorization service answers only about the person acting.
- `every-action-through-a-service.authorization-never-checks-sign-in`: An authorization service never tests whether anyone is signed in.
- `every-action-through-a-service.business-rules-in-the-action-service`: A rule that holds whoever acts is a can-function in the action's own service, run first by the action.
- `every-action-through-a-service.on-behalf-combines-both-checks`: The interface reads the same combined check the on-behalf service makes.
- `every-action-through-a-service.on-behalf-returns-first-refusal`: The on-behalf service returns the first refusal of the authorization check, then of the action's own check.
- `every-action-through-a-service.action-check-defined-once`: The action check type is defined once, in a shared support module that every module uses.
- `every-action-through-a-service.action-services-use-entity-services`: An action service that changes an entity calls that entity's own service and never writes it itself.
- `every-action-through-a-service.calculations-stay-pure`: A calculation service returns data and leaves it to the caller to decide what to store.

## Retired

- `every-action-through-a-service.actor-actions-through-on-behalf`: retired: a copy of `acting-on-behalf.actors-use-on-behalf`, which owns the rule; kept so the key is never reused.
- `every-action-through-a-service.on-behalf-checks-then-delegates`: retired: a copy of `acting-on-behalf.on-behalf-never-writes`, which owns the rule; kept so the key is never reused.
