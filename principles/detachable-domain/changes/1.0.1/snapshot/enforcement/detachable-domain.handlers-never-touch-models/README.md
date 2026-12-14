---
type: lookup-reference
title: detachable-domain.handlers-never-touch-models
description: "an HTTP handler, command or listener that uses a model class fails"
---

# detachable-domain.handlers-never-touch-models

> No entry point handler uses a persistence model, not even of its own domain.

## What it checks

Classes in the entry-point folders (handlers, commands, listeners, jobs) use no model class and return none; they talk to a service in data classes.

## Why

A handler that reads or returns a model couples the caller or the frontend to the table shape and skips the owner’s invariants.
