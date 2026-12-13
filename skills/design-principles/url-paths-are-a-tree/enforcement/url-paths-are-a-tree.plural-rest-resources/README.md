---
type: lookup-reference
title: 'url-paths-are-a-tree.plural-rest-resources: what it checks'
description: 'Resource paths are plural and follow the list, create, show and edit shape.'
---

# url-paths-are-a-tree.plural-rest-resources

## What it checks

Resource segments are plural words, and a resource exposes only the list, `create`, `{id}` and `{id}/edit` shapes plus other actions after the id.

## Why

Everyone already knows this shape, so a path is guessed right before it is looked up.
