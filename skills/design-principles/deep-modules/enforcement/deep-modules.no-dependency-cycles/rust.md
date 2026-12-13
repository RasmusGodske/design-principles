---
type: lookup-reference
title: deep-modules.no-dependency-cycles in Rust
description: "Same graph, built from use crate::modules lines in a test."
---

# deep-modules.no-dependency-cycles in Rust

Same graph, built from use crate::modules lines in a test.

```rust
// edges: HashMap<String, HashSet<String>> from the use lines; fail on the first back edge found by DFS
```
