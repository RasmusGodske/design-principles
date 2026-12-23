---
type: lookup-reference
title: safe-maintenance-mode.drain-finishes-running-work
description: What a mechanical check of the rule safe-maintenance-mode.drain-finishes-running-work looks at, and why it exists.
---

# safe-maintenance-mode.drain-finishes-running-work

Turning the switch on by draining lets running work finish.

## What it checks

A slow piece of work is running when the switch is turned on by draining. It finishes, its result is stored, and no new work starts.

## Why

Work that is cut off leaves something half done, and somebody has to find out what.
