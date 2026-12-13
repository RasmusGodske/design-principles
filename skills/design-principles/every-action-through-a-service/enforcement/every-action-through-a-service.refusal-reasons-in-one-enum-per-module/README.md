---
type: lookup-reference
title: 'every-action-through-a-service.refusal-reasons-in-one-enum-per-module: what it checks'
description: 'Each module keeps its refusal reasons in one enum in its data folder, each with a stable key and a human message.'
---

# every-action-through-a-service.refusal-reasons-in-one-enum-per-module

## What it checks

Each module has one refusal-reason enum or type in its data folder, and refusals are created only from its cases.

## Why

Every way an action can be refused is then readable in one file, and tests compare the key, not the wording.
