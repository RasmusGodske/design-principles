---
type: lookup-reference
title: deep-modules.modules-root-only in Rust
description: "A test that walks src/ and looks for module-shaped folders outside src/modules/."
---

# deep-modules.modules-root-only in Rust

A test that walks src/ and looks for module-shaped folders outside src/modules/.

```rust
#[test]
fn modules_live_under_the_root() {
    for dir in walk_dirs("src") {
        let looks_like_module = dir.join("README.md").exists() && dir.join("public").is_dir();
        let under_root = dir.starts_with("src/modules");
        assert!(!looks_like_module || under_root, "{} is a module outside src/modules", dir.display());
    }
}
```

walk_dirs is a few lines of std::fs recursion, or the walkdir crate.
