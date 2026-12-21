---
type: lookup-reference
title: deep-modules.no-vague-names in Rust
description: "Text check for banned type-name suffixes."
---

# deep-modules.no-vague-names in Rust

Text check for banned type-name suffixes.

```rust
// regex over src/: \b(pub )?(struct|trait|enum) \w+(Manager|Helper|Util)\b -> fail
```
