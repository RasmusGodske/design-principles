---
type: lookup-reference
title: framework-and-implementation.records-bind-to-engine
description: "does each record carry an engine key and get evaluated only by that engine?"
---

# framework-and-implementation.records-bind-to-engine

> Every authored record stores the key of the engine it was authored under.

## What it checks

A reviewer asks: is the key stored with the record, non-null, and is evaluation routed by it? A record routed by the current default engine fails.

## Why

Binding by key is what lets old and new engines coexist indefinitely.
