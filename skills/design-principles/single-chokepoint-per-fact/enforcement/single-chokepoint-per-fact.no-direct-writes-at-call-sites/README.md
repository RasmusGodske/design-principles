---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-direct-writes-at-call-sites: what it checks'
description: 'Only the owning service calls create, save or delete on a stored record; call sites go through the service.'
---

# single-chokepoint-per-fact.no-direct-writes-at-call-sites

## What it checks

Calls that create, save, update or delete a stored record appear only inside that record's owning services.

## Why

A direct write at a call site is a second, informal definition of the rules.
