---
type: lookup-reference
title: safe-deletion.soft-deleted-not-a-dependent
description: What the check looks at for the rule "A soft-deleted thing is not counted as a dependent when deciding a removal."
---

# safe-deletion.soft-deleted-not-a-dependent

> A soft-deleted thing is not counted as a dependent when deciding a removal.

## What it checks

A test soft-deletes the only dependent of a thing and asserts the thing can now be removed, and that the refusal list never shows the soft-deleted one.

## Why

To the user a soft-deleted thing no longer exists, so it uses nothing.
