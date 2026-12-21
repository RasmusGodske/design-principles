---
type: lookup-reference
title: framework-and-implementation.queryable-data-in-private-table
description: "does an implementation keep queryable state in the locker instead of its own table?"
---

# framework-and-implementation.queryable-data-in-private-table

> Data an implementation must query lives in a table that the implementation owns.

## What it checks

A reviewer asks: when an implementation needs to look something up (resolve a webhook by a vendor account id, index sync state), is it in a private table with its own columns?

## Why

A locker is record-attached configuration, not a database; vendor-named columns are fine in a table the implementation owns outright.
