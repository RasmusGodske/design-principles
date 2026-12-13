---
type: lookup-reference
title: deep-modules.data-class-buckets
description: "is each data class in the bucket for its role: an action’s input, a data view’s output, or a domain value?"
---

# deep-modules.data-class-buckets

> Each data class sits in the bucket of its role: action payload, view or domain value.

## What it checks

A reviewer asks of each data class: is it the input of an action (payloads), the output of a data view (views), or a domain value (root)? Entry points own none: they pass payloads on and present views.

## Why

The suffix signals the layer without reading the path, and a flat mix of the three hides which shapes are contracts.
