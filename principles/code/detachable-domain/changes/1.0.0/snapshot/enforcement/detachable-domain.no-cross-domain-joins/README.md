---
type: lookup-reference
title: detachable-domain.no-cross-domain-joins
description: "does any query span tables owned by two domains?"
---

# detachable-domain.no-cross-domain-joins

> No query joins the tables of two domains.

## What it checks

A reviewer asks of each query, scope and raw statement: do the tables belong to one domain? A join across two welds them into one database; a shared table written by two domains is the same fault.

## Why

Separate databases and services stay possible only while no query assumes one schema.
