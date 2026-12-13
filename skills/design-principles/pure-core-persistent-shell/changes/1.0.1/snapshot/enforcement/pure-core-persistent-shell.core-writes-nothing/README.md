---
type: lookup-reference
title: pure-core-persistent-shell.core-writes-nothing
description: "a core that uses the database, queue, event, mail, file or clock facilities fails"
---

# pure-core-persistent-shell.core-writes-nothing

> A pure core writes nothing and dispatches nothing.

## What it checks

The classes designated as cores (by folder or interface) use no facility that writes or dispatches: database writes, queues, events, mail, files, network, the clock, randomness.

## Why

Persistence is the caller’s decision; a core that writes cannot run in a sandbox, in a shadow run, or twice.
