---
type: lookup-reference
title: 'acting-on-behalf.verified-caller-is-an-actor: what it checks'
description: 'A caller verified by a signature or a token acts as an actor of its own, through an on-behalf service.'
---

# acting-on-behalf.verified-caller-is-an-actor

## What it checks

For each entry point whose caller is no logged-in person but is verified (a webhook with a signature, a public link with a token): does its junction resolve an actor for that caller, and does the entry point call an on-behalf service that names that kind of principal? Or does it call a base service directly, turn off a visibility filter, or borrow a made-up user?

## Why

The caller is known and verified, so it can be refused like any other actor. Without an actor, the entry point is a back door around the checks and the audit trail.
