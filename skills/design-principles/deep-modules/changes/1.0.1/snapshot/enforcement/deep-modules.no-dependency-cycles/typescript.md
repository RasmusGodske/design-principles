---
type: lookup-reference
title: deep-modules.no-dependency-cycles in TypeScript
description: "dependency-cruiser ships a circular-dependency rule."
---

# deep-modules.no-dependency-cycles in TypeScript

dependency-cruiser ships a circular-dependency rule.

```ts
forbidden: [{ name: 'no-circular', severity: 'error', from: {}, to: { circular: true } }]
```

File-level cycles include cycles inside one module; scope from and to to src/modules/*/ if only module-level cycles matter.
