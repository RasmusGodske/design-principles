---
type: lookup-reference
title: 'single-chokepoint-per-fact.one-writer-per-fact: what it checks'
description: 'For each piece of stored data there is exactly one place in the code that creates, changes or deletes it.'
---

# single-chokepoint-per-fact.one-writer-per-fact

## What it checks

List every piece of code that creates, changes or deletes this data, hooks and bulk scripts included: is there more than one implementation of its rules?

## Why

Each extra implementation will eventually disagree with the others, and which version a customer gets depends on which button was pressed.
