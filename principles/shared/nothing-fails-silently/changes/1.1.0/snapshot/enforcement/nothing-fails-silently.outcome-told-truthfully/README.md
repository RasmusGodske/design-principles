---
type: lookup-reference
title: nothing-fails-silently.outcome-told-truthfully
description: The question a reviewer asks about the rule nothing-fails-silently.outcome-told-truthfully, and why it exists.
---

# nothing-fails-silently.outcome-told-truthfully

What failed, was refused or was only partly done is never reported as done, and what was done is never reported as failed.

## What it checks

For each call that can fail: what does the caller get when it is refused, when it stops halfway, and when it succeeds but the step after it fails?

## Why

Whoever trusts a false "done" does nothing more, and whoever trusts a false "failed" does it again.
