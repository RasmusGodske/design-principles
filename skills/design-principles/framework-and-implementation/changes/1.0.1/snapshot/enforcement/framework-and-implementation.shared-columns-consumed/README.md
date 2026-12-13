---
type: lookup-reference
title: framework-and-implementation.shared-columns-consumed
description: "does the framework branch on, query by, or display this column generically?"
---

# framework-and-implementation.shared-columns-consumed

> A column on a shared table exists only when the framework itself consumes its value.

## What it checks

A reviewer asks of each new column or field on a framework-owned table: does the framework itself use it? If only the implementation reads it, it belongs in the implementation’s locker or its own table.

## Why

Each shared column is one more thing every future implementation must live with.
