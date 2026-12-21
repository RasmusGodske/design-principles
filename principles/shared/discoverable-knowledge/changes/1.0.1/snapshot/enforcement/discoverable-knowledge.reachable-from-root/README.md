---
type: lookup-reference
title: discoverable-knowledge.reachable-from-root
description: What a mechanical check of the rule discoverable-knowledge.reachable-from-root, and why it exists.
---

# discoverable-knowledge.reachable-from-root

Every governed document is reachable from the top-level README by following links.

## What it checks

Starting at the root README and following relative markdown links, every governed document is visited; unvisited ones are orphans.

## Why

A document nothing references cannot be found by a reader or an agent, however good it is.

## Per stack

- [Script](./script.md)
