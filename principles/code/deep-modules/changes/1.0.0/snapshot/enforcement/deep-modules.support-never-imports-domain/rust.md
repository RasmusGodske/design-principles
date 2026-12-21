---
type: lookup-reference
title: deep-modules.support-never-imports-domain in Rust
description: "Text check over src/modules/support."
---

# deep-modules.support-never-imports-domain in Rust

Text check over src/modules/support.

```rust
// in files under support/: any 'use crate::modules::<m>' with <m> != support is a failure
```
