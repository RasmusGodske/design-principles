---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-direct-writes-at-call-sites in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# single-chokepoint-per-fact.no-direct-writes-at-call-sites in Rust

Make writing functions private to the owning module (`pub(super)` or a crate-private table type), so a call elsewhere does not compile. A text check backs it up: write statements (`insert`, `update`, `delete`) only in files under the entity's creation, update or deletion services.
