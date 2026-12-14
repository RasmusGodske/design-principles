---
type: lookup-reference
title: data-minimization.trim-before-first-write
description: The question a reviewer asks for the rule "Excluded data is rejected or trimmed before the first point of persistence, not afterwards."
---

# data-minimization.trim-before-first-write

> Excluded data is rejected or trimmed before the first point of persistence, not afterwards.

## What it checks

Trace an inbound payload to the first place it is written. Has the filter already run at that point?

## Why

Cleaning up after a write still leaves a window and a backup in which the data existed.
