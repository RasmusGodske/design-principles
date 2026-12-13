---
type: lookup-reference
title: deep-modules.data-class-buckets
description: "is each data class in the bucket for its role: an action’s input, a data view’s output, or a domain value?"
---

# deep-modules.data-class-buckets

> Action payloads, view data and domain data classes sit in three separate buckets, each with its own suffix.

## What it checks

A reviewer asks of each data class: is it the input of an action (payloads), the output of a data view (views), or a domain value (root)? Entry points own none: they pass payloads on and present views.

## Why

The suffix signals the layer without reading the path, and a flat mix of the three hides which shapes are contracts.
