---
type: lookup-reference
title: 'single-chokepoint-per-fact.matching-values-written-together: what it checks'
description: 'Stored values that must agree are produced by one function, so they cannot be written separately.'
---

# single-chokepoint-per-fact.matching-values-written-together

## What it checks

For any two stored values that must match (a document and its checksum, a total and its lines): is there a code path that writes one without the other?

## Why

A mismatch is invisible when the second value was meant to be what catches mismatches.
