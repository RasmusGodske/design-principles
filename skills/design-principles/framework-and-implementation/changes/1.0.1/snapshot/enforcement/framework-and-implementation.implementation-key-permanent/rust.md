---
type: lookup-reference
title: framework-and-implementation.implementation-key-permanent in Rust
description: "The same snapshot test as a cargo test."
---

# framework-and-implementation.implementation-key-permanent in Rust

The same snapshot test as a cargo test.

```rust
#[test]
fn keys_are_permanent() {
    let minted: BTreeMap<String, String> = read_json("tests/fixtures/implementation-keys.json");
    for (key, type_name) in minted {
        assert_eq!(registry().get(&key), Some(&type_name), "key {key} was lost or reassigned");
    }
}
```
