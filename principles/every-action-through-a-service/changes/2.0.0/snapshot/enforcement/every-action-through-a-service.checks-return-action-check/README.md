---
type: lookup-reference
title: 'every-action-through-a-service.checks-return-action-check: what it checks'
description: 'Every authorization and business-rule check returns an action check, never a boolean.'
---

# every-action-through-a-service.checks-return-action-check

## What it checks

`may_*` and `can_*` functions declare the shared action check type as their return type.

## Why

A bare yes or no cannot carry the reason the interface shows or the code the tests compare.
