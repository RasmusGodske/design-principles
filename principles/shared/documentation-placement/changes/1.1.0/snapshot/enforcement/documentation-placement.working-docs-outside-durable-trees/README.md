---
type: lookup-reference
title: documentation-placement.working-docs-outside-durable-trees
description: The question a reviewer asks about the rule documentation-placement.working-docs-outside-durable-trees, and why it exists.
---

# documentation-placement.working-docs-outside-durable-trees

In-flight working documents live in a dedicated working-document area, outside the durable trees.

## What it checks

A reviewer checks any durable knowledge in such a document was copied into its proper durable one and the history left behind.

## Why

Durable trees must stay true; working documents are expected to go stale.
