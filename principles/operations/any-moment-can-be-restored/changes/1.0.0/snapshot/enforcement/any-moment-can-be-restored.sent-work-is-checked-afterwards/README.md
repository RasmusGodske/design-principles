---
type: lookup-reference
title: any-moment-can-be-restored.sent-work-is-checked-afterwards
description: The question a reviewer asks about the rule any-moment-can-be-restored.sent-work-is-checked-afterwards, and why it exists.
---

# any-moment-can-be-restored.sent-work-is-checked-afterwards

After a restore, what the app sent to other systems after the restore point is checked by hand.

## What it checks

There is a list, for any minute, of what left the app since: payments, letters, calls that change something elsewhere. It does not live only in the database that was restored.

## Why

The other systems remember what the restored database has forgotten, so it is done twice or not at all.
