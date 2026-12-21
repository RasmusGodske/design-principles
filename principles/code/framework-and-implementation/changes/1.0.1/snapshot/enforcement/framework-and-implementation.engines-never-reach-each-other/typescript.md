---
type: lookup-reference
title: framework-and-implementation.engines-never-reach-each-other in TypeScript
description: "dependency-cruiser."
---

# framework-and-implementation.engines-never-reach-each-other in TypeScript

dependency-cruiser.

```ts
forbidden: [{ name: 'engines-isolated', severity: 'error',
  from: { path: '^src/engines/([^/]+)/' },
  to: { path: '^src/engines/', pathNot: '^src/engines/$1/' } }]
```
