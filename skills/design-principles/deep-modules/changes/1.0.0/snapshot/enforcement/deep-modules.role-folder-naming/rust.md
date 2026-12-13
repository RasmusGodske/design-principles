---
type: lookup-reference
title: deep-modules.role-folder-naming in Rust
description: "Text check: role folder to suffix."
---

# deep-modules.role-folder-naming in Rust

Text check: role folder to suffix.

```rust
// services/ -> files named *_service.rs, one 'pub struct <CamelCase of file>' per file
// fail with file:line when a pub type does not match the file name or a second pub type appears
```
