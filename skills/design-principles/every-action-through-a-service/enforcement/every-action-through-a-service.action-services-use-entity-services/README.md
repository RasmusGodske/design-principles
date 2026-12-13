---
type: lookup-reference
title: 'every-action-through-a-service.action-services-use-entity-services: what it checks'
description: 'An action service that changes an entity calls that entity''s creation, update or deletion service and never writes it itself.'
---

# every-action-through-a-service.action-services-use-entity-services

## What it checks

Action services (sending, calculating, importing, triggering) do not import stored-record classes or database access.

## Why

An import that writes cars itself is a second definition of how a car is created.
