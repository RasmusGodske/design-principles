---
type: lookup-reference
title: framework-and-implementation.conformance-suite in Rust
description: "A generic function called once per registered implementation."
---

# framework-and-implementation.conformance-suite in Rust

A generic function called once per registered implementation.

```rust
fn conformance(imp: &dyn Implementation) { /* assertions on every contract method */ }
#[test]
fn all_implementations_conform() {
    for (_key, imp) in registry().all() { conformance(imp.as_ref()); }
}
```
