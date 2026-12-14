---
type: lookup-reference
title: watched-dependencies.scan-runs-on-schedule
description: What a mechanical check of the rule watched-dependencies.scan-runs-on-schedule, and why it exists.
---

# watched-dependencies.scan-runs-on-schedule

The vulnerability scan also runs on a schedule, so a vulnerability published while nobody pushes is caught.

## What it checks

Does the same scan also run on a timer, not only when someone pushes?

## Why

A vulnerability is published on its own day. If the scan runs only on a push, a quiet repository learns of it months late.
