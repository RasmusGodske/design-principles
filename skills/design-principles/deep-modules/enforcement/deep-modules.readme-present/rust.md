---
type: lookup-reference
title: deep-modules.readme-present in Rust
description: "The same walk as a cargo test over src/modules."
---

# deep-modules.readme-present in Rust

The same walk as a cargo test over src/modules.

```rust
#[test]
fn every_module_has_a_readme() {
    for module in module_dirs("src/modules") {   // recurses through nested modules/ folders
        assert!(module.join("README.md").exists(), "{} has no README.md", module.display());
    }
}
```
