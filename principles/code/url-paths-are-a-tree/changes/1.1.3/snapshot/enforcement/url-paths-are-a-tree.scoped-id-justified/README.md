---
type: lookup-reference
title: 'url-paths-are-a-tree.scoped-id-justified: what it checks'
description: 'A child is addressed through its parent only when its id means something only inside the parent.'
---

# url-paths-are-a-tree.scoped-id-justified

## What it checks

Is the child's id meaningful only inside the parent (an issue number within a repository), or does it already identify the child on its own?

## Why

A path with two ids needs a check that they belong together, and that check will eventually be forgotten.
