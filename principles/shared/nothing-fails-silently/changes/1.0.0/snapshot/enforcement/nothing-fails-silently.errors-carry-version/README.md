---
type: lookup-reference
title: nothing-fails-silently.errors-carry-version
description: What a mechanical check of the rule nothing-fails-silently.errors-carry-version, and why it exists.
---

# nothing-fails-silently.errors-carry-version

Every error carries the version that raised it.

## What it checks

Raise a test error: does it carry the build's version?

## Why

An error without a version cannot be tied to the code that produced it.
