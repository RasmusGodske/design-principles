---
type: lookup-reference
title: config-and-record.mint-ids-at-authoring
description: The question a reviewer asks for the rule "When nothing has a natural name, the id is minted by the authoring code before any row exists."
---

# config-and-record.mint-ids-at-authoring

> When nothing has a natural name, the id is minted by the authoring code before any row exists.

## What it checks

Where a thing has no natural key, who creates its id and when? It should be the code that authors it, before persisting.

## Why

A creator-minted key lets one part reference another in memory, with no insert-order dependency and no live database during authoring.
