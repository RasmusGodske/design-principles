---
type: lookup-reference
title: data-minimization.audit-stores-references
description: What the check looks at for the rule "A durable history record stores the identifier of a person, never a copy of their personal fields."
---

# data-minimization.audit-stores-references

> A durable history record stores the identifier of a person, never a copy of their personal fields.

## What it checks

Inspect the schema of audit, activity and history tables for column names that look like personal fields. It is a heuristic with an allowlist for deliberate exceptions, so it flags candidates for a person to confirm.

## Why

Copies make erasure incomplete, go stale in rows promised immutable, and widen the damage of a breach.
