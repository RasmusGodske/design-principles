---
type: lookup-reference
title: 'single-chokepoint-per-fact.chokepoint-built-with-first-caller: what it checks'
description: 'The shared place for creating, changing or deleting data is built with the first caller, not when the second one appears.'
---

# single-chokepoint-per-fact.chokepoint-built-with-first-caller

## What it checks

Does the code that writes the data live in a named service anyone can find, or inline in its first caller where a second caller will copy it?

## Why

The write code is being written today either way; the only choice is whether it is findable.
