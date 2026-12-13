---
type: lookup-reference
title: deep-modules.listeners-in-consumer
description: "does this listener sit in the consumer module, and does only the owning module fire the event?"
---

# deep-modules.listeners-in-consumer

> An event listener lives in the module that reacts, never in the module that fires the event.

## What it checks

A reviewer asks: is the listener in the module that reacts to the event, and is the published event class fired only by the services of the module that owns it?

## Why

The producer should not know its consumers; the published event is the value that travels, and dispatch stays inside the owner.
