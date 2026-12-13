---
type: lookup-reference
title: 'acting-on-behalf.skipping-is-visible: what it checks'
description: 'Code that deliberately calls a base service without control or audit says so where a reviewer will see it.'
---

# acting-on-behalf.skipping-is-visible

## What it checks

For each caller of a base service that is not an on-behalf service: is the decision not to control or audit it written down next to it?

## Why

Skipping on purpose, as in a migration or test setup, is a decision; skipping by accident is a back door.
