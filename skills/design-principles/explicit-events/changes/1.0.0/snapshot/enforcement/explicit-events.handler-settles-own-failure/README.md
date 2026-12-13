---
type: lookup-reference
title: explicit-events.handler-settles-own-failure
description: The question a reviewer asks about the rule explicit-events.handler-settles-own-failure, and why it exists.
---

# explicit-events.handler-settles-own-failure

A handler reached from a native event or a plain emit settles a failed request itself and never leaves a rejected promise.

## What it checks

A reviewer checks handlers wired to native events show the failure to the person and catch it.

## Why

Nobody holds the promise, so an unhandled rejection is a failure the person never sees.
