---
type: lookup-reference
title: deep-modules.support-never-imports-domain in TypeScript
description: "dependency-cruiser."
---

# deep-modules.support-never-imports-domain in TypeScript

dependency-cruiser.

```ts
forbidden: [{ name: 'support-not-domain', severity: 'error',
  from: { path: '^src/modules/support/' },
  to: { path: '^src/modules/', pathNot: '^src/modules/support/' } }]
```
