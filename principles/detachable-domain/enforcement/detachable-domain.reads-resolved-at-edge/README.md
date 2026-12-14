---
type: lookup-reference
title: detachable-domain.reads-resolved-at-edge
description: "does the shell ask the neighbour’s service and hand the answer to logic that never calls the neighbour?"
---

# detachable-domain.reads-resolved-at-edge

> A domain resolves reads from a neighbour at its edge and passes the resolved data into its logic.

## What it checks

A reviewer asks: when domain A needs a fact from B, does A’s shell ask B’s service once, then pass the data class in, so that A’s logic has no call to B?

## Why

The logic then runs on hand-built data, and moving B away changes only the shell.
