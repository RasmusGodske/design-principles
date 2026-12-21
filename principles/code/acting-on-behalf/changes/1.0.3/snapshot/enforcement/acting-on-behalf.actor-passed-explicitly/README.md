---
type: lookup-reference
title: 'acting-on-behalf.actor-passed-explicitly: what it checks'
description: 'An on-behalf service takes the actor as an explicit argument and never reads the current user from ambient request state.'
---

# acting-on-behalf.actor-passed-explicitly

## What it checks

No on-behalf service calls a "current user", session, request or global lookup; the actor arrives as a parameter.

## Why

Jobs, assistants and command-line tools have no request, so an ambient lookup finds nobody (and lets everything through) or finds the wrong person.
