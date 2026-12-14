---
type: lookup-reference
title: 'acting-on-behalf.actors-use-on-behalf: what it checks'
description: 'Every entry point that serves an actor calls an on-behalf service and never calls a base service directly.'
---

# acting-on-behalf.actors-use-on-behalf

## What it checks

Handlers, commands, tool endpoints and jobs that act for someone import only on-behalf services; a deliberate bypass sits in a short allowlist with a reason.

## Why

A path that skips the on-behalf service because nobody thought about it is a back door that no rule applies to.
