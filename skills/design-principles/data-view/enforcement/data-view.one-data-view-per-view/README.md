---
type: lookup-reference
title: 'data-view.one-data-view-per-view: what it checks'
description: 'Each view has exactly one data view that returns exactly one view shape, named as a pair.'
---

# data-view.one-data-view-per-view

## What it checks

For each class named `<Name>DataView` there is exactly one `<Name>View` shape returned by it, and no shape without a data view.

## Why

The pair lets each side find the other, and one shape per view keeps "not in this view" apart from "not for this actor".
