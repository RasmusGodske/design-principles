---
status: checked
check: verify-release
version: 1.0.0
---

`scripts/verify-release.mjs` computes the expected version from the base on main and refuses any other, so a version cannot go down or repeat.
