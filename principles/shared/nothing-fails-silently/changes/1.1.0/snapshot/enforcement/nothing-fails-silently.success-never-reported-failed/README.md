---
type: lookup-reference
title: nothing-fails-silently.success-never-reported-failed
description: The question a reviewer asks about the rule nothing-fails-silently.success-never-reported-failed, and why it exists.
---

# nothing-fails-silently.success-never-reported-failed

What was done is never reported as failed.

## What it checks

For each call with work after it: what does the caller get when the call succeeds and the step after it fails?

## Why

Whoever trusts a false "failed" does it again.
