---
type: lookup-reference
title: 'acting-on-behalf.on-behalf-never-writes: what it checks'
description: 'An on-behalf service only checks and delegates: it never queries, writes or sends anything itself.'
---

# acting-on-behalf.on-behalf-never-writes

## What it checks

On-behalf services depend only on the services they guard, authorization and support types, never on persistence or outbound clients.

## Why

An on-behalf service with queries of its own has started a second definition of the domain, and everything that calls the base service skips it.
