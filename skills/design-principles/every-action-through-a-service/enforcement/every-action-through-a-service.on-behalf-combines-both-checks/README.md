---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-combines-both-checks: what it checks'
description: 'The on-behalf service returns the first refusal of the authorization check, then the action''s own check, and the interface reads that same combined check.'
---

# every-action-through-a-service.on-behalf-combines-both-checks

## What it checks

Does the combined check the on-behalf service returns to the interface equal the one it acts on?

## Why

A button enabled by one check and refused by another is a bug that only shows in use.
