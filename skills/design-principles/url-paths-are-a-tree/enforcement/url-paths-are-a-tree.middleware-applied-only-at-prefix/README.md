---
type: lookup-reference
title: 'url-paths-are-a-tree.middleware-applied-only-at-prefix: what it checks'
description: 'Middleware and prefixes are set only in the one routes file that nests the groups, never on a single route and never inside a module.'
---

# url-paths-are-a-tree.middleware-applied-only-at-prefix

## What it checks

Calls that attach middleware or a prefix appear only in the group barrel file; modules contribute route files without them.

## Why

A new rule for a whole part of the product is then added at one junction instead of to a list of routes.
