---
type: lookup-reference
title: 'url-paths-are-a-tree.shallow-nesting: what it checks'
description: 'A path nests a child under its parent only to list or create children, and a path with two parameters is marked as using a scoped id.'
---

# url-paths-are-a-tree.shallow-nesting

## What it checks

A path with more than one parameter uses a parameter named with a `scoped_` prefix for the second one, which marks the exception for review.

## Why

Once you have the child's own id the parent's adds nothing, and two ids in one path must be checked to belong together, a check that gets forgotten.
