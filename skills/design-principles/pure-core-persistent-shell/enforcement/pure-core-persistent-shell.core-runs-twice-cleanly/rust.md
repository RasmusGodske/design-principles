---
type: lookup-reference
title: pure-core-persistent-shell.core-runs-twice-cleanly in Rust
description: "Same test; a recording fake stands in for any sink."
---

# pure-core-persistent-shell.core-runs-twice-cleanly in Rust

Same test; a recording fake stands in for any sink.

```rust
#[test]
fn twice_is_the_same() {
    let a = calculate(&config(), &input());
    let b = calculate(&config(), &input());
    assert_eq!(a, b);
}
```
