---
type: lookup-reference
title: protected-sensitive-data.key-read-at-start-required
description: The question a reviewer asks about the rule protected-sensitive-data.key-read-at-start-required, and why it exists.
---

# protected-sensitive-data.key-read-at-start-required

The app reads the key when it starts and does not start without it.

## What it checks

A test that starts the app without the key and expects it to refuse.

## Why

A missing key must be a failed deployment, not a night of garbled data.
