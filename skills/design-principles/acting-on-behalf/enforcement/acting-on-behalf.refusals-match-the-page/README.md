---
type: lookup-reference
title: 'acting-on-behalf.refusals-match-the-page: what it checks'
description: 'A request sent directly, skipping the page, gets exactly the refusal the page would have given.'
---

# acting-on-behalf.refusals-match-the-page

## What it checks

For each write, an actor for whom the action is absent gets a plain forbidden (or not found) with no detail, and an actor for whom it is blocked gets the same reason the action list showed.

## Why

Hiding a button protects nothing if the endpoint behind it answers differently.
