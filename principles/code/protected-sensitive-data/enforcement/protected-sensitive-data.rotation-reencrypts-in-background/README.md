---
type: lookup-reference
title: protected-sensitive-data.rotation-reencrypts-in-background
description: The question a reviewer asks about the rule protected-sensitive-data.rotation-reencrypts-in-background, and why it exists.
---

# protected-sensitive-data.rotation-reencrypts-in-background

Values are re-encrypted with the new key by a background job that can be stopped and resumed.

## What it checks

A reviewer reads the job: where does it record its progress, and what happens when it is killed halfway?

## Why

A rotation that needs downtime or all-or-nothing will never be started.
