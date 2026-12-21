---
type: lookup-reference
title: documentation-placement.no-volatile-state
description: The question a reviewer asks about the rule documentation-placement.no-volatile-state, and why it exists.
---

# documentation-placement.no-volatile-state

A document states no counts, present lists, exact signatures or "for now" facts that the code already holds.

## What it checks

A reviewer applies the staleness test to each sentence: if it would become false, point to where the fact lives or let structure carry it.

## Why

Prose copies of volatile state drift, and teach readers to distrust every document.
