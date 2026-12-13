---
type: lookup-reference
title: explicit-events.caller-invokes-service
description: The question a reviewer asks about the rule explicit-events.caller-invokes-service, and why it exists.
---

# explicit-events.caller-invokes-service

A controller or on-behalf service calls the one service method that does the work, visibly at the call site.

## What it checks

A reviewer follows each controller action to the service call that does the work and checks nothing else starts it behind the scenes.

## Why

A named call site is a named cause, and it is where the checks for who may act already run.
