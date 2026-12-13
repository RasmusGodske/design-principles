---
type: lookup-reference
title: detachable-domain.set-shaped-cross-domain-contracts
description: "is there a per-item cross-domain call in a loop that a set-shaped call would replace?"
---

# detachable-domain.set-shaped-cross-domain-contracts

> A contract between domains takes a set of references, never one reference per call.

## What it checks

A reviewer asks: does the neighbour’s service offer a set-shaped read, and is it resolved in bulk once per request, not once per item?

## Why

A per-item call is an N+1 the moment the neighbour is remote.
