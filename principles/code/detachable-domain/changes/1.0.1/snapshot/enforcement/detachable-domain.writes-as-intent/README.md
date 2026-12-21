---
type: lookup-reference
title: detachable-domain.writes-as-intent
description: "does this domain ever write a neighbour’s row, or does it only ask the neighbour’s service to change it?"
---

# detachable-domain.writes-as-intent

> A write to another domain’s entity is expressed as intent and executed by the owner’s service.

## What it checks

A reviewer asks: is every change to B’s data a call to B’s service, or an intent data class that B’s service executes? Nothing in A creates, updates or deletes a B row.

## Why

The owner’s invariants, events and audit apply to every change only when every change goes through the owner.
