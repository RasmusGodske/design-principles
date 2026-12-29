---
type: lookup-reference
title: 'url-paths-are-a-tree.get-only-reads: what it checks'
description: 'A GET handler never creates, changes or deletes anything.'
---

# url-paths-are-a-tree.get-only-reads

## What it checks

No handler registered for GET calls a creation, update or deletion service.

## Why

A GET that changes something can be triggered by a link preview, a prefetch or a crawler.
