---
type: lookup-reference
title: testing.legacy-only-shrinks
description: What a mechanical check of the rule testing.legacy-only-shrinks, and why it exists.
---

# testing.legacy-only-shrinks

Tests not yet migrated sit in one legacy branch whose file count never rises.

## What it checks

The number of files under the legacy branch is at most the committed ceiling, and the ceiling is lowered when files leave.

## Why

"Nothing new is added here" becomes a fact rather than a hope.

## Per stack

- [Laravel](./laravel.md)
