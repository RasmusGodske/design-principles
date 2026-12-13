---
type: lookup-reference
title: detachable-domain.models-owner-only in Rust
description: "Text check over src/: a path to another domain’s models module is rejected."
---

# detachable-domain.models-owner-only in Rust

Text check over src/: a path to another domain’s models module is rejected.

```rust
// in a file of domain <d>: fail on 'crate::modules::<other>::models' where <other> != <d>
// in a file under <d>/entrypoints: fail on any 'models::' import
```
