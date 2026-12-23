---
type: lookup-reference
title: any-moment-can-be-restored.app-stands-still-first
description: What a mechanical check of the rule any-moment-can-be-restored.app-stands-still-first looks at, and why it exists.
---

# any-moment-can-be-restored.app-stands-still-first

Before a restore, the app is put in safe maintenance mode.

## What it checks

The restore command refuses to swap the database while the app is not standing still.

## Why

What is written during the swap lands in one of the two databases, and nobody knows which.
