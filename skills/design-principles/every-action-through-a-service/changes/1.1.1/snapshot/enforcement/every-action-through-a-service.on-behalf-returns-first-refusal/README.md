---
type: lookup-reference
title: every-action-through-a-service.on-behalf-returns-first-refusal
description: The question a reviewer asks about the rule every-action-through-a-service.on-behalf-returns-first-refusal, and why it exists.
---

# every-action-through-a-service.on-behalf-returns-first-refusal

The on-behalf service returns the first refusal of the authorization check, then of the action's own check.

## What it checks

Does the on-behalf service return the authorization refusal when there is one, and only otherwise the action's own refusal?

## Why

The person is told the first reason that applies, and the order never changes between screens.
