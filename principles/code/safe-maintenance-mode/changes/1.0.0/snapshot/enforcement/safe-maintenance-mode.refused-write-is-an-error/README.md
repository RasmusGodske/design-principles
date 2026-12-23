---
type: lookup-reference
title: safe-maintenance-mode.refused-write-is-an-error
description: What a mechanical check of the rule safe-maintenance-mode.refused-write-is-an-error looks at, and why it exists.
---

# safe-maintenance-mode.refused-write-is-an-error

A write the database refuses while the switch is on shows up as an error.

## What it checks

The refused write of the rule before reaches the place where errors alert somebody, with the name of the work that tried.

## Why

The error names the part that did not listen to the switch, so it can be taught to.
