---
type: lookup-reference
title: documentation-placement.no-volatile-state
description: The question a reviewer asks about the rule documentation-placement.no-volatile-state, and why it exists.
---

# documentation-placement.no-volatile-state

A document states no counts, present lists, exact signatures or "for now" facts that the code already holds, unless a script checks them against the code or they record how things were on a given date.

## What it checks

A reviewer applies the staleness test to each sentence: if it would become false, point to where the fact lives or let structure carry it. A number a script keeps right, and a record with its date, pass.

## Why

Prose copies of volatile state drift, and teach readers to distrust every document.
