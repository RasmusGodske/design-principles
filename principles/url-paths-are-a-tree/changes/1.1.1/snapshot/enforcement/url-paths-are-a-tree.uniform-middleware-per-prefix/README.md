---
type: lookup-reference
title: 'url-paths-are-a-tree.uniform-middleware-per-prefix: what it checks'
description: 'Every route under a prefix has the same middleware, none missing and none extra.'
---

# url-paths-are-a-tree.uniform-middleware-per-prefix

## What it checks

For each access prefix, the set of middleware on every route equals the set declared for the prefix.

## Why

A route is protected because of where it is, and a reviewer reads a handful of junctions rather than hundreds of routes.
