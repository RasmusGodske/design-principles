---
type: lookup-reference
title: nothing-fails-silently.new-errors-announced-once
description: The question a reviewer asks about the rule nothing-fails-silently.new-errors-announced-once, and why it exists.
---

# nothing-fails-silently.new-errors-announced-once

A new kind of error alerts the people who maintain the app once, before a user notices, not once per occurrence.

## What it checks

Is there an alert on a new error group, going to a person who acts, and is it once per group?

## Why

Per-occurrence alerts are noise; no alert at all is a silent failure.
