---
type: lookup-reference
title: safe-deletion.archive-records-actor-time-reason
description: What the check looks at for the rule "Archiving records who archived the thing, when, and why."
---

# safe-deletion.archive-records-actor-time-reason

> Archiving records who archived the thing, when, and why.

## What it checks

Archivable tables carry columns for the actor, the time and the reason, and a test asserts that archiving fills all three.

## Why

The next person who finds an archived thing wants to know why it is there.
