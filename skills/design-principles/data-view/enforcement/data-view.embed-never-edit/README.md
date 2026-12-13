---
type: lookup-reference
title: 'data-view.embed-never-edit: what it checks'
description: 'An on-behalf service''s answer goes into the view shape as it arrived, and the data view never removes or changes anything inside it.'
---

# data-view.embed-never-edit

## What it checks

Does the view contain exactly what each on-behalf service returned, or did the data view drop a row or blank a field on the way?

## Why

A data view that edits answers gives the visibility rule a second home; reviewing the on-behalf service would no longer say what the view shows.
