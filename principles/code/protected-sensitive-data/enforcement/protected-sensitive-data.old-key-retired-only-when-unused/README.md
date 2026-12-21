---
type: lookup-reference
title: protected-sensitive-data.old-key-retired-only-when-unused
description: The question a reviewer asks about the rule protected-sensitive-data.old-key-retired-only-when-unused, and why it exists.
---

# protected-sensitive-data.old-key-retired-only-when-unused

An old key is retired only after a check shows that no stored value uses it.

## What it checks

A query or scan counting stored values still written with the old key, and a retire step that refuses while the count is above zero.

## Why

Retiring a key that something still uses is losing the data it protects.
