---
type: lookup-reference
title: data-minimization.snapshot-only-when-result-depends
description: The question a reviewer asks for the rule "A value is snapshotted into a durable record only when the computed result depends on it."
---

# data-minimization.snapshot-only-when-result-depends

> A value is snapshotted into a durable record only when the computed result depends on it.

## What it checks

For every field copied into a durable record, would the computed result be the same if the field were only a reference? If yes, it should be a reference.

## Why

A result-bearing snapshot is the audit trail doing its job; any other copy is stale data and erasure debt.
