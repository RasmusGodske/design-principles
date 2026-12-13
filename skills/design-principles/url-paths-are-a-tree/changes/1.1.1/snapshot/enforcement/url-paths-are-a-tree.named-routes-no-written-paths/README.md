---
type: lookup-reference
title: 'url-paths-are-a-tree.named-routes-no-written-paths: what it checks'
description: 'The interface refers to every route by its name, never by a written path.'
---

# url-paths-are-a-tree.named-routes-no-written-paths

## What it checks

No page, component or link in the interface contains a path written as a string.

## Why

Renaming a path then fails at build time everywhere it is used, instead of leaving broken links.
