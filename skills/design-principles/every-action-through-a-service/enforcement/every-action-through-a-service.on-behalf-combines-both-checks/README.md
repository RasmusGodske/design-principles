---
type: lookup-reference
title: 'every-action-through-a-service.on-behalf-combines-both-checks: what it checks'
description: 'The interface reads the same combined check the on-behalf service makes: the authorization check first, then the action''s own.'
---

# every-action-through-a-service.on-behalf-combines-both-checks

## What it checks

Does the combined check the on-behalf service returns to the interface equal the one it acts on?

## Why

A button enabled by one check and refused by another is a bug that only shows in use.
