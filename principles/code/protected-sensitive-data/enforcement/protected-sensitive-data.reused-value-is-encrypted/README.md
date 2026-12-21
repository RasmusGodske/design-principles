---
type: lookup-reference
title: protected-sensitive-data.reused-value-is-encrypted
description: The question a reviewer asks about the rule protected-sensitive-data.reused-value-is-encrypted, and why it exists.
---

# protected-sensitive-data.reused-value-is-encrypted

A value the app must use again is stored encrypted.

## What it checks

A test that stores a recognisable fake key through the normal path and checks the stored bytes do not contain it, and that reading returns it.

## Why

What must be used again cannot be hashed, so it must be unreadable without the key.
