---
type: lookup-reference
title: deep-modules.public-surface-only in Rust
description: "Text check over src/: a path into another module must stop at the module root or at its public folder."
---

# deep-modules.public-surface-only in Rust

Text check over src/: a path into another module must stop at the module root or at its public folder.

```rust
// pseudo: for each "use crate::modules::<other>::<rest>" in a file of module <m>, with <other> != <m>:
//   fail unless <rest> is empty or starts with "public"
```

Rust visibility (pub(crate), pub(super)) does part of this for free; the check covers what visibility cannot say.
