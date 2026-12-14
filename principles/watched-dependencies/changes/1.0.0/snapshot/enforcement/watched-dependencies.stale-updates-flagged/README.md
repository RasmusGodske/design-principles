---
type: lookup-reference
title: watched-dependencies.stale-updates-flagged
description: What a mechanical check of the rule watched-dependencies.stale-updates-flagged, and why it exists.
---

# watched-dependencies.stale-updates-flagged

The scheduled run flags update proposals that have been open too long.

## What it checks

Does the scheduled run list update proposals open longer than an agreed time, and make that visible (a failure, a message, a label)?

## Why

Update proposals left open pile into a large, risky upgrade and keep a security fix waiting behind them.
