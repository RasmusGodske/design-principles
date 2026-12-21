---
type: lookup-reference
title: pure-core-persistent-shell.core-takes-and-returns-data
description: "a core whose signature mentions a model, a connection or a query builder fails"
---

# pure-core-persistent-shell.core-takes-and-returns-data

> A pure core’s parameters and results are plain data classes, never persistence models.

## What it checks

The parameter and return types of the designated cores are data classes or scalars; no model, no collection of models, no query builder.

## Why

A persistence object smuggles in a connection, lazy relations, global scopes and identity that only means something in one database.
