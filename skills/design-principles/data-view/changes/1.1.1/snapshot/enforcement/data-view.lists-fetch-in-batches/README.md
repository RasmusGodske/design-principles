---
type: lookup-reference
title: 'data-view.lists-fetch-in-batches: what it checks'
description: 'A list view asks an on-behalf service once for the whole page of rows, never once per row.'
---

# data-view.lists-fetch-in-batches

## What it checks

Does the list view call an on-behalf service inside a loop over rows?

## Why

One call per row is one query per row.
