---
status: review
lens: versions
version: 1.0.0
---

The version of each release is computed by `npm run release:apply` from the change files and the keys, and `scripts/verify-release.mjs` refuses a pull request whose versions are not the ones required; nobody types one.
