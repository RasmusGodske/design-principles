---
type: lookup-reference
title: framework-and-implementation.implementation-key-permanent
description: "a key present in the committed list of keys that is missing or changed in the code fails"
---

# framework-and-implementation.implementation-key-permanent

> Every implementation has a permanent key that is minted once, never renamed and never reused.

## What it checks

A committed list of every key ever minted; a test fails when a key in the list is absent from the registry or when a key is reused for a different implementation.

## Why

Records bind to implementations by key, so a changed key silently orphans every record authored under it.
