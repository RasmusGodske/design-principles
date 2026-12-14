---
type: lookup-reference
title: nothing-fails-silently.errors-carry-actor
description: What a mechanical check of the rule nothing-fails-silently.errors-carry-actor, and why it exists.
---

# nothing-fails-silently.errors-carry-actor

Every error carries an id of who was acting.

## What it checks

Raise a test error while acting as a user: does it carry the user's id, and no name or address?

## Why

Knowing who was affected is how a team judges size and finds a reproduction.
