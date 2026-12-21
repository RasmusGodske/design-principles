---
type: lookup-reference
title: 'every-action-through-a-service.actor-actions-through-on-behalf: what it checks'
description: 'Every action a person, token or agent triggers goes through an on-behalf service, whether or not it touches an entity.'
---

# every-action-through-a-service.actor-actions-through-on-behalf

## What it checks

Entry points that act for someone call on-behalf services, for entity actions and for others such as sending a mail or starting an import.

## Why

Without that layer, who-is-acting logic spreads over every entry point, and the copy someone forgets is the hole.
