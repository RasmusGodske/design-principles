---
type: lookup-reference
title: pure-core-persistent-shell.core-reads-nothing in Rust
description: "The core takes data and a trait object for anything impure, and the test passes a fake that panics."
---

# pure-core-persistent-shell.core-reads-nothing in Rust

The core takes data and a trait object for anything impure, and the test passes a fake that panics.

```rust
struct NoReads;
impl Resolver for NoReads { fn fetch(&self, _: &Ref) -> ! { panic!("core read something it was not given") } }
#[test]
fn core_reads_nothing() { let _ = calculate(&config(), &input(), &NoReads); }
```

If the core has no resolver parameter at all, the compiler already proves it.
