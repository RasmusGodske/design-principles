---
type: lookup-reference
title: explicit-events.unchanged-save-changes-nothing
description: The question a reviewer asks about the rule explicit-events.unchanged-save-changes-nothing, and why it exists.
---

# explicit-events.unchanged-save-changes-nothing

Opening something and saving it unchanged leaves what is stored exactly as it was, also when it is stored in an older format.

## What it checks

Is there a test that loads a stored value, saves it untouched and compares the two, also for a value written before this change?

## Why

A setting that changes because somebody pressed save is noticed late, and nobody can say who changed it.
