---
type: lookup-reference
title: safe-maintenance-mode.switch-needs-no-restart
description: What a mechanical check of the rule safe-maintenance-mode.switch-needs-no-restart looks at, and why it exists.
---

# safe-maintenance-mode.switch-needs-no-restart

The switch takes effect without restarting anything.

## What it checks

The switch is turned on while the application's processes are running. They notice it by themselves.

## Why

A restart cuts running work in half, and a switch read only at the start is not a switch.
