---
type: lookup-reference
title: protected-sensitive-data.key-can-be-rotated
description: The question a reviewer asks about the rule protected-sensitive-data.key-can-be-rotated, and why it exists.
---

# protected-sensitive-data.key-can-be-rotated

The encryption key can always be rotated without losing data.

## What it checks

A test that encrypts with one key, adds a second, and reads everything with both; it must pass before the project ships.

## Why

A key that cannot be changed turns a leak into a permanent one.
