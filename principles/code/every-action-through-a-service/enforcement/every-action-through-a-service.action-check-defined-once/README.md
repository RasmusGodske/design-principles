---
type: lookup-reference
title: 'every-action-through-a-service.action-check-defined-once: what it checks'
description: 'The action check type is defined once, in a shared support module that every module uses.'
---

# every-action-through-a-service.action-check-defined-once

## What it checks

Is there a single definition of the "allowed or refused with a reason" type, with no per-module variants?

## Why

One type everywhere means a page, a test and an API response read a refusal the same way.
