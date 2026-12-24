---
type: lookup-reference
title: decide-once.key-stays
description: What a check of the rule decide-once.key-stays looks at, and why it exists.
---

# decide-once.key-stays

The key of a UX decision is never renamed or used again for something else.

## What it checks

Every key on the list before the change is on it after the change, either in use or among the retired, and no retired key is in use again.

## Why

A key that disappears leaves pages pointing at nothing. One that is used again makes old pages say something they never meant.
