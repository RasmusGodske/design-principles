---
type: lookup-reference
title: deep-modules.reserved-root-only in Rust
description: "A module root holds only mod.rs, README.md and a closed list of role folders."
---

# deep-modules.reserved-root-only in Rust

A module root holds only mod.rs, README.md and a closed list of role folders.

```rust
const ROOT_ALLOWED: [&str; 9] = ["mod.rs", "README.md", "public", "services", "models",
    "data", "entrypoints", "modules", "working-agreements"];
// for each module dir: every entry name must be in ROOT_ALLOWED, else fail with file:line style message
```
