---
type: lookup-reference
title: deep-modules.support-groups-one-way in Rust
description: "Text check, same shape as the support-imports-no-domain check."
---

# deep-modules.support-groups-one-way in Rust

Text check, same shape as the support-imports-no-domain check.

```rust
// files under support/runtime: reject 'use crate::modules::support::testing' and '...::development'
```

cargo features or cfg gates can additionally leave the other groups out of the release build.
