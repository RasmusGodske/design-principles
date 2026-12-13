---
type: lookup-reference
title: 'every-action-through-a-service.calculations-stay-pure: what it checks'
description: 'A calculation service returns data and leaves it to the caller to decide what to store.'
---

# every-action-through-a-service.calculations-stay-pure

## What it checks

Does the calculation return a value, with storing done by a caller through an entity service?

## Why

A pure calculation is tested without a database and reused by anything that needs the number.
