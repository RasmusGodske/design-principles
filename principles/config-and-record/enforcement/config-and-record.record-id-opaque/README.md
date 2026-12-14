---
type: lookup-reference
title: config-and-record.record-id-opaque
description: The question a reviewer asks for the rule "Logic never computes on a Record's id or looks it up in a database."
---

# config-and-record.record-id-opaque

> Logic never computes on a Record's id or looks it up in a database.

## What it checks

Is the id used only for attribution in outputs and for grouping or equality? Any arithmetic on it, or any lookup of it from inside the logic, means a handle is being treated as a value.

## Why

An opaque handle is what lets the same logic run on real rows or on fabricated input in a sandbox.
