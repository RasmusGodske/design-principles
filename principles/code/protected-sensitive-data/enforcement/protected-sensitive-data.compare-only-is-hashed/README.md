---
type: lookup-reference
title: protected-sensitive-data.compare-only-is-hashed
description: The question a reviewer asks about the rule protected-sensitive-data.compare-only-is-hashed, and why it exists.
---

# protected-sensitive-data.compare-only-is-hashed

A value that is only ever compared is stored as a hash.

## What it checks

A test that stores a recognisable fake password and token through the normal path and checks the stored value is a hash and not the fake value.

## Why

Anything compared and never read back has no reason to be recoverable.
