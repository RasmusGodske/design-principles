---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-raw-queries-changing-data in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# single-chokepoint-per-fact.no-raw-queries-changing-data in Rust

A text check over `src/`: the strings `INSERT`, `UPDATE` and `DELETE` (in raw query macros or calls) may appear only in the owning services' files.
