---
type: lookup-reference
title: safe-deletion.decide-per-item
description: The question a reviewer asks for the rule "The answer (refuse, archive or delete) is decided per item at the moment of removing, not once per kind of thing."
---

# safe-deletion.decide-per-item

> The answer (refuse, archive or delete) is decided per item at the moment of removing, not once per kind of thing.

## What it checks

Does the removal path inspect this item's dependents now, or does it apply one fixed answer to the whole kind?

## Why

A product never sold can be deleted, the same product after its first invoice can only be archived, and while a live rule names it, it cannot go at all.
