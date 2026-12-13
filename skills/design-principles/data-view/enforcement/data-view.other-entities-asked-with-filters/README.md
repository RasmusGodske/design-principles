---
type: lookup-reference
title: 'data-view.other-entities-asked-with-filters: what it checks'
description: 'A slice of another entity is asked of that entity''s owner as a filter, and a filter that does not exist is added to the owner''s on-behalf service.'
---

# data-view.other-entities-asked-with-filters

## What it checks

Does the data view choose the slice (which filter, how many) while the owner decides which rows this actor may see in it, or does the data view filter results itself?

## Why

A filter added to the owner is available to every caller and keeps the visibility rule in one home.
