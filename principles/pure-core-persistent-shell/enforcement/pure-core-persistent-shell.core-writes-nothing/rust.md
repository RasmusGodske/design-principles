---
type: lookup-reference
title: pure-core-persistent-shell.core-writes-nothing in Rust
description: "Text check over core modules, or a crate boundary: put cores in a crate that does not depend on the database or HTTP crates."
---

# pure-core-persistent-shell.core-writes-nothing in Rust

Text check over core modules, or a crate boundary: put cores in a crate that does not depend on the database or HTTP crates.

```rust
// cores/ is its own crate: Cargo.toml lists no sqlx, diesel, reqwest, tokio::fs ...
// the compiler then enforces what a text check can only approximate
```
