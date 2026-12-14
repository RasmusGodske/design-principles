---
type: lookup-reference
title: 'every-action-through-a-service.deletion-checks-can-delete-first: what it checks'
description: 'The deletion service holds its "may this go" check as an action check that the deletion always runs first.'
---

# every-action-through-a-service.deletion-checks-can-delete-first

## What it checks

Does the deletion service run its can-delete check first, itself, so no caller (a job included) can skip it?

## Why

A check kept only in an entry point is skipped by every other way in.
