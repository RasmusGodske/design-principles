---
type: lookup-reference
title: deep-modules.public-surface-only in TypeScript
description: "dependency-cruiser: a file may import from another module only through its index."
---

# deep-modules.public-surface-only in TypeScript

dependency-cruiser: a file may import from another module only through its index.

```ts
// .dependency-cruiser.cjs
forbidden: [{
  name: 'module-public-surface-only',
  severity: 'error',
  from: { path: '^src/modules/([^/]+)/' },
  to: {
    path: '^src/modules/[^/]+/',
    pathNot: ['^src/modules/$1/', '^src/modules/[^/]+/index\\.ts$'],
  },
}]
```
