---
type: lookup-reference
title: 'acting-on-behalf.unopenable-is-not-found: what it checks'
description: 'An actor who may not open a record gets the same answer as for a record that does not exist.'
---

# acting-on-behalf.unopenable-is-not-found

## What it checks

For each actor who may not open a record, the answer is identical to the answer for an id that does not exist.

## Why

A different answer confirms the record exists, which is itself a leak.
