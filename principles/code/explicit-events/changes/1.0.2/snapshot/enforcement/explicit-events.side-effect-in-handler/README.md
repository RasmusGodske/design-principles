---
type: lookup-reference
title: explicit-events.side-effect-in-handler
description: The question a reviewer asks about the rule explicit-events.side-effect-in-handler, and why it exists.
---

# explicit-events.side-effect-in-handler

Work that changes something outside the component or record runs in the handler of the event that caused it.

## What it checks

For every request, save, navigation or notification in the diff, the reviewer names the event that causes it and finds the work in that event's handler.

## Why

An explicit cause lets anything that plays the same gesture, a test or an assistant, run the same code and the same checks.
