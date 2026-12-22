---
type: lookup-reference
title: data-minimization.outside-data-picked-by-field
description: The question a reviewer asks about the rule data-minimization.outside-data-picked-by-field, and why it exists.
---

# data-minimization.outside-data-picked-by-field

> Data from another system is passed on only as the fields chosen for it, never as the whole answer.

## What it checks

For each answer from another system: is there a written list of the fields that are used, and would a new field stop there? Look at screens, files, logs and tools that other programs or agents call.

## Why

Whoever hands on the whole answer has decided to share fields they have never seen.
