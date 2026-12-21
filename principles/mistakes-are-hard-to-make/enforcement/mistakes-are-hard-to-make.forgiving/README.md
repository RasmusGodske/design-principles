---
type: lookup-reference
title: mistakes-are-hard-to-make.forgiving
description: The questions a reviewer asks about the rule mistakes-are-hard-to-make.forgiving, and why it exists.
---

# mistakes-are-hard-to-make.forgiving

A field accepts the obvious variations of a valid value as that value.

## What it checks

A reviewer enters the obvious variations of a valid value (extra spaces, a pasted web address that holds the value, a different but common way of writing a date) and checks each is accepted as the value. A field that forgives is easy to test: a short list of the variations it must accept, run as a test.

## Why

When the system can tell what was meant, an error teaches nothing and costs the person a retry.
