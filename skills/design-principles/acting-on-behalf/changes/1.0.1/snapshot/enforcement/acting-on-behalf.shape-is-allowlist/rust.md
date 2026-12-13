---
type: lookup-reference
title: 'acting-on-behalf.shape-is-allowlist in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# acting-on-behalf.shape-is-allowlist in Rust

A `syn`-based check (or, rougher, a regex over `pub fn` signatures): in the on-behalf folder every returned type must come from the module's `data` folder, never from the entity or table module.
