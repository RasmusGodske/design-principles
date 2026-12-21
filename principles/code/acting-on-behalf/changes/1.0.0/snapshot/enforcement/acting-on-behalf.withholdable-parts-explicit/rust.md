---
type: lookup-reference
title: 'acting-on-behalf.withholdable-parts-explicit in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# acting-on-behalf.withholdable-parts-explicit in Rust

Make the parts a struct that does not implement `Default`, and prove with a compile-fail test (the `trybuild` crate) that a call which leaves a part unstated does not build.
