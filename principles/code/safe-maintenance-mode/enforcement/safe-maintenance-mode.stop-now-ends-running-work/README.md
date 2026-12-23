---
type: lookup-reference
title: safe-maintenance-mode.stop-now-ends-running-work
description: What a mechanical check of the rule safe-maintenance-mode.stop-now-ends-running-work looks at, and why it exists.
---

# safe-maintenance-mode.stop-now-ends-running-work

Turning the switch on by stopping now ends running work at once.

## What it checks

The same slow piece of work is running when the switch is turned on by stopping now. It ends without a further write.

## Why

When data is being damaged, waiting for the work that damages it makes it worse.
