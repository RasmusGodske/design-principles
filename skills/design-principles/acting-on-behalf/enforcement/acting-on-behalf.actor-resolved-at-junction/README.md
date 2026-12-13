---
type: lookup-reference
title: 'acting-on-behalf.actor-resolved-at-junction: what it checks'
description: 'The actor is resolved once, at the junction where a way in starts, and nothing below the junction reads the session, a header or a token to find who is asking.'
---

# acting-on-behalf.actor-resolved-at-junction

## What it checks

Code that reads a session, a header or a token lives only in the authentication module, and every route group that serves an actor has the resolver in its middleware.

## Why

When two ways in set "who is asking" differently and services read it from the request, every service inherits every difference, and nobody can tell which way a call came in.
