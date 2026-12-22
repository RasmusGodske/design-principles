---
type: index
title: Explicit Events — enforcement
description: How each rule of Explicit Events can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Explicit Events — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `explicit-events.no-watcher-requests`: a lint selector rejects request calls inside a watcher callback.
- `explicit-events.baseline-only-shrinks`: CI compares the baseline with the base branch and fails if it grew.
- `explicit-events.no-model-events-for-business-work`: a test or grep fails on observers and model-event hooks registered in business code.

## Needs review

- `explicit-events.unchanged-save-changes-nothing`: ask for the test that loads a stored value, saves it untouched and compares, with old values among the examples.
- `explicit-events.format-moved-by-migration`: ask which migration moves the old data when a change brings a new stored format.
- `explicit-events.side-effect-in-handler`: ask what event caused each request, write, reload or notification, and whether its handler starts it.
- `explicit-events.watcher-exception-says-why`: ask whether every remaining watcher is one of the allowed kinds or explains itself.
- `explicit-events.handler-is-awaitable`: ask whether whoever pressed the control can wait for exactly the work it started.
- `explicit-events.handler-reports-result`: ask whether the handler says what it did in sentences a person would read.
- `explicit-events.one-result-helper`: ask whether handlers copy the answer-to-sentences conversion.
- `explicit-events.handler-settles-own-failure`: ask what happens to the promise when nobody awaits it and the request fails.
- `explicit-events.convert-when-touched`: ask whether a touched file still holds a watcher request or a plain event the change could have converted.
- `explicit-events.model-events-only-for-every-write`: ask whether the hook is a guard or a derived value, or work a caller should have asked for.
- `explicit-events.caller-invokes-service`: ask whether the work is visible where the request is handled.

## Not worth enforcing

(none)
