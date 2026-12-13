---
type: lookup-reference
title: 'data-view.data-views-do-not-nest: what it checks'
description: 'A data view never calls another data view.'
---

# data-view.data-views-do-not-nest

## What it checks

No data view imports or calls another data view; a part shared by several views is an on-behalf service method or a filter on one.

## Why

One level of composition keeps "what is in this view" readable in one file.
