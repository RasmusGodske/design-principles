---
type: lookup-reference
title: safe-maintenance-mode.database-refuses-writes
description: What a mechanical check of the rule safe-maintenance-mode.database-refuses-writes looks at, and why it exists.
---

# safe-maintenance-mode.database-refuses-writes

Once running work is done or ended, the database refuses writes from the application.

## What it checks

With the switch on and the check saying quiet, a write goes straight to the database as the application's user, past the switch. It is refused.

## Why

It is the only stop that also holds for a part nobody remembered.
