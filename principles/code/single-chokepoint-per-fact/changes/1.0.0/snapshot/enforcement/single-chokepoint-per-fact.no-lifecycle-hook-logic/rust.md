---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-lifecycle-hook-logic in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# single-chokepoint-per-fact.no-lifecycle-hook-logic in Rust

A text check over the persistence module: no trigger-like callbacks registered on the models, and a migration check that rejects database triggers (`CREATE TRIGGER`) in the schema files.
