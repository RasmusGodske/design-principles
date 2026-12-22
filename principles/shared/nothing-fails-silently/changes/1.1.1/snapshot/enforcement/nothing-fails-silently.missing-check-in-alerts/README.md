---
type: lookup-reference
title: nothing-fails-silently.missing-check-in-alerts
description: What a mechanical check of the rule nothing-fails-silently.missing-check-in-alerts, and why it exists.
---

# nothing-fails-silently.missing-check-in-alerts

A missing check-in alerts within a window a little longer than the job's period.

## What it checks

Does the monitor of each watched job alert when a check-in is late, and is its window a little longer than the job's period?

## Why

A job that never starts raises no error; the alert on its missing check-in is the only sign.
