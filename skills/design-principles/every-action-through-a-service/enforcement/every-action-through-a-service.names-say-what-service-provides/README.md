---
type: lookup-reference
title: 'every-action-through-a-service.names-say-what-service-provides: what it checks'
description: 'A service''s name says what it provides and never ends in a catch-all word such as Service alone, Manager, Helper or Util.'
---

# every-action-through-a-service.names-say-what-service-provides

## What it checks

Service names match `<Subject><Action>Service` and none is `<Entity>Service`, `Manager`, `Helper`, `Util`, `Repository` or `Writer`.

## Why

A catch-all name invites everything and grows until nobody knows what it is for.
