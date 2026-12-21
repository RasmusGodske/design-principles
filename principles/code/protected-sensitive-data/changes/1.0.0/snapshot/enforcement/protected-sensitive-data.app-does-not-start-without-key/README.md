---
type: lookup-reference
title: protected-sensitive-data.app-does-not-start-without-key
description: The question a reviewer asks about the rule protected-sensitive-data.app-does-not-start-without-key, and why it exists.
---

# protected-sensitive-data.app-does-not-start-without-key

The app does not start without the key.

## What it checks

A test that starts the app without the key and expects it to refuse; the app reads the key when it starts.

## Why

A missing key must be a failed deployment, not a night of garbled data.
