---
type: lookup-reference
title: 'acting-on-behalf.actors-are-stored-rows: what it checks'
description: 'An actor that is not a person is a stored row, created by its owner or by a migration with an authored key, never on first use.'
---

# acting-on-behalf.actors-are-stored-rows

## What it checks

For each kind of actor that is not a person (a connected system, the holder of a public link): is it a row, created by the creation service of the thing that owns it in the same transaction, or inserted by a migration under an authored key and found by that key? Is there any place that creates one when it is first needed, or finds a global one by its row id?

## Why

Created on first use, two requests at once make two actors, and the audit trail splits. Found by row id, the code depends on a number that differs between environments. A stored row means history is a plain reference.
