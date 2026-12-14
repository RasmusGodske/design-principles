---
type: binding-rule
title: Every Action Through a Service
description: A module's services are the actions it exposes; every action goes through a service named after what it provides. Rules for all services, and which page to read for entity, on-behalf, authorization and other action services.
---

# Every Action Through a Service

> **A module's services are the actions you can take with it. Every action the code can take goes through a service, and a service's name says what it provides. Nothing creates, changes, removes or reads anything except through the service that offers it.**

## Why this exists

- **The services are the module's menu.** Open a module's services and you see every action it offers, without reading handlers, jobs or tools. If what you want is not a service or a function on one, it does not exist yet (the exclusion test of [one obvious place](../deep-modules/one-obvious-place.md)).
- **One place to change what an action does.** When an action always ends in one service, that is where a lock, an event or a new check is added, once, for every caller. When the same thing is created in six places, every new rule about it has to be added six times, and the one place someone forgets is where it breaks.
- **The name tells the next person what belongs in it.** A `CarCreationService` makes it obvious that updating does not go there. A `CarService` invites everything and grows until nobody knows what it is for.

## Rules for every service

1. **Every action goes through a service.** Handlers, commands, tool endpoints, jobs and listeners are entry points: they call a service and never act themselves.
2. **A service's name says what it provides.** `CarCreationService`, `WelcomeMailSendingService` pass. `CarService`, `CarManager`, `MailHelper` fail: they offer everything, so they offer nothing in particular.
3. **The and-test.** If you cannot say what a service provides without "and", it is two services.
4. **Siblings say when to use which.** When two services offer kinds of the same action, each one's description says when to choose it over the other ([concept families](../concept-families/README.md)).
5. **One action, one place.** When several callers need the same action with their own extra steps, each gets its own purpose-specific service, and all of them end in the one service that performs the action ([single chokepoint per fact](../single-chokepoint-per-fact/README.md)).

## Which page to read

| You are working on | Read |
|---|---|
| Creating, changing, removing or reading stored things (entities) | [entity services](entity-services.md) |
| An action a person, token or agent triggers, of any kind | [on-behalf services](on-behalf-services.md) |
| Deciding who may do what, and where a rule about the thing itself goes | [authorization services](authorization-services.md) |
| An action that is not about one stored entity: sending, calculating, triggering, importing | [action services](action-services.md) |
| A shape for "allowed, or refused with a reason" that every module can share | [the action check example](examples/action-check.md) |

## How it relates

- **Single chokepoint per fact** says each fact has one writer; this principle says that writer is a service, named after its action.
- **Acting on behalf** says actor requests go through an on-behalf service; [on-behalf services](on-behalf-services.md) says how they mirror the services they guard.
- **Detachable domain** says other modules reach an entity only through its owning services.
- **One obvious place** decides which module and folder a service lives in; this principle decides what it is and what it is called.
