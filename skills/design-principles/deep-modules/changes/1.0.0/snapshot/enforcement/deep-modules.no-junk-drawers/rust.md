---
type: lookup-reference
title: deep-modules.no-junk-drawers in Rust
description: "Part of the module-layout check over src/."
---

# deep-modules.no-junk-drawers in Rust

Part of the module-layout check over src/.

```rust
const BANNED: [&str; 5] = ["helpers", "util", "common", "shared", "misc"];
#[test]
fn no_junk_drawers() {
    for dir in walk_dirs("src") {
        let name = dir.file_name().unwrap().to_string_lossy();
        assert!(!BANNED.contains(&name.as_ref()), "{} is a junk drawer", dir.display());
    }
}
```
