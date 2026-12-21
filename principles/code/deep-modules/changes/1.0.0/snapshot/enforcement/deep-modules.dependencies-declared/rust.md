---
type: lookup-reference
title: deep-modules.dependencies-declared in Rust
description: "A test that parses use crate::modules:: lines and the README frontmatter of each module."
---

# deep-modules.dependencies-declared in Rust

A test that parses use crate::modules:: lines and the README frontmatter of each module.

```rust
// for each module m: declared = frontmatter(m/README.md).depends_on[*].paths
// for each use crate::modules::<other>::... in m's own files: fail unless covered by declared
// output: file:line  "imports <other> without declaring it"
```
