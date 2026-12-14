---
type: lookup-reference
title: pure-core-persistent-shell.core-survives-json in Rust
description: "serde round trip in a test."
---

# pure-core-persistent-shell.core-survives-json in Rust

serde round trip in a test.

```rust
#[test]
fn json_round_trip() {
    let input = input();
    let again: Input = serde_json::from_str(&serde_json::to_string(&input).unwrap()).unwrap();
    assert_eq!(calculate(&config(), &input), calculate(&config(), &again));
}
```
