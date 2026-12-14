---
type: lookup-reference
title: framework-and-implementation.unknown-key-fails-loudly in Rust
description: "The registry returns a Result and the test checks the error."
---

# framework-and-implementation.unknown-key-fails-loudly in Rust

The registry returns a Result and the test checks the error.

```rust
#[test]
fn unknown_key_is_an_error() {
    assert!(matches!(registry().resolve("no-such-key"), Err(RegistryError::UnknownKey(_))));
}
```
