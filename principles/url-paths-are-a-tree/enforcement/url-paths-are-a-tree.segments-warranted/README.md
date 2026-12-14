---
type: lookup-reference
title: 'url-paths-are-a-tree.segments-warranted: what it checks'
description: 'A new area or a new access segment is added only when behaviour truly differs for everything below it.'
---

# url-paths-are-a-tree.segments-warranted

## What it checks

Which one behaviour (frame, access level, limit, logging) is different for everything below this new prefix, and could the routes sit in an existing segment?

## Why

Segments added without a difference in behaviour are noise; routes forced into the wrong one inherit the wrong protection.
