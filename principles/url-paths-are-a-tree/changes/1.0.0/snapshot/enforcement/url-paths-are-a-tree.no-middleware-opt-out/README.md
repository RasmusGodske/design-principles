---
type: lookup-reference
title: 'url-paths-are-a-tree.no-middleware-opt-out: what it checks'
description: 'No route removes what a parent prefix added.'
---

# url-paths-are-a-tree.no-middleware-opt-out

## What it checks

The code never excludes a parent's middleware for a route or a sub-prefix.

## Why

The promise "everything under this prefix requires sign-in" is worth something only if nothing below can opt out.
