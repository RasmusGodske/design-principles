---
type: lookup-reference
title: every-action-answers.shows-running
description: What a mechanical check of the rule every-action-answers.shows-running looks at, and why it exists.
---

# every-action-answers.shows-running

An action that is not instant shows that it is running, where it was started, until it ends.

## What it checks

Find every control whose action waits on the server (a button that sends a request, a form that submits, a switch that saves). Each must use the shared busy state while it waits, so it shows it is working and cannot be pressed again. A control that waits without it fails. A reviewer still checks long and background work, which a script cannot judge.

## Why

A control that looks the same while it waits invites a second press, and two presses make two records.
