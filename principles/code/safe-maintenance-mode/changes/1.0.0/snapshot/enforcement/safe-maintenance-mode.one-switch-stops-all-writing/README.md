---
type: lookup-reference
title: safe-maintenance-mode.one-switch-stops-all-writing
description: What a mechanical check of the rule safe-maintenance-mode.one-switch-stops-all-writing looks at, and why it exists.
---

# safe-maintenance-mode.one-switch-stops-all-writing

One switch stops everything in the application that can write: requests that change data, background jobs and scheduled tasks.

## What it checks

With the switch on, a test tries every way the application can write: a request that changes data, a job, a scheduled task, a message from outside. None of them changes the database.

## Why

The part that was forgotten is the one that writes into the restore.
