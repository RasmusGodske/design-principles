---
type: lookup-reference
title: 'url-paths-are-a-tree.named-routes-no-written-paths: what it checks'
description: 'Every route has a name, and the interface builds paths with generated helpers and never writes them out.'
---

# url-paths-are-a-tree.named-routes-no-written-paths

## What it checks

Each registered route has a name, and no page, component or link in the interface contains a path written as a string.

## Why

Renaming a path then fails at build time everywhere it is used, instead of leaving broken links.
