---
type: lookup-reference
title: detachable-domain.owner-decides-constraint-errors
description: "does the owning service catch the constraint violation and turn it into a typed domain error, with the constraint kept in the database?"
---

# detachable-domain.owner-decides-constraint-errors

> The owning service translates a database constraint violation into a domain error.

## What it checks

A reviewer asks: is the unique index or foreign key still in the database as the real arbiter, and does the owning service, not the caller, catch its violation and raise a domain error?

## Why

Translating the violation is the service owning its entity’s invariants; the constraint stays the source of truth because the database is the only arbiter under concurrency.
