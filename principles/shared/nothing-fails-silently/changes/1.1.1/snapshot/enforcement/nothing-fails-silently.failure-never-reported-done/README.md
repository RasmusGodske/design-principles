---
type: lookup-reference
title: nothing-fails-silently.failure-never-reported-done
description: The question a reviewer asks about the rule nothing-fails-silently.failure-never-reported-done, and why it exists.
---

# nothing-fails-silently.failure-never-reported-done

What failed, was refused or was only partly done is never reported as done.

## What it checks

For each call that can fail: what does the caller get when it is refused, and when it stops halfway?

## Why

Whoever trusts a false "done" does nothing more.
