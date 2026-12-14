---
type: lookup-reference
title: detachable-domain.tests-do-not-seed-neighbours
description: "does this test seed another domain’s tables to set up its scenario?"
---

# detachable-domain.tests-do-not-seed-neighbours

> A domain’s tests represent a neighbour as hand-built data, never as seeded tables.

## What it checks

A reviewer asks: does the test of domain A create rows in B’s tables, or fake B’s service with a few data classes?

## Why

A test that needs B’s rows shows that A reaches past B’s service to B’s storage.
