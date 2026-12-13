---
type: lookup-reference
title: 'data-view.view-per-view-not-per-entity: what it checks'
description: 'A data view serves one view, not one entity, so each view has its own shape.'
---

# data-view.view-per-view-not-per-entity

## What it checks

Is one shape reused by several views of the same entity, so that a missing part could mean "not in this view" or "not for this actor"?

## Why

Sharing a shape mixes the two kinds of absence and the receiver can no longer tell them apart.
