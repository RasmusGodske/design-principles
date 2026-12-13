---
type: lookup-reference
title: 'acting-on-behalf.actor-has-principal-and-performer: what it checks'
description: 'The actor is one value holding the principal whose permissions apply and the performer, which defaults to the principal.'
---

# acting-on-behalf.actor-has-principal-and-performer

## What it checks

Does the actor value passed to on-behalf services say both on whose behalf and by whom, so that impersonation, tokens and assistants need no new shape?

## Why

An application that passes the pair from day one does not change shape the day it first needs impersonation or an audit of who really acted.
