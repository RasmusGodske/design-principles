---
type: lookup-reference
title: deep-modules.dependencies-declared in TypeScript
description: "Generate dependency-cruiser rules from the README frontmatter, then run depcruise."
---

# deep-modules.dependencies-declared in TypeScript

Generate dependency-cruiser rules from the README frontmatter, then run depcruise.

```ts
// build step: for each module, read depends_on and emit
// { name: 'declared-deps', from: { path: '^src/modules/<m>/' },
//   to: { path: '^src/modules/', pathNot: ['^src/modules/<m>/', ...declaredPaths] } }
// into a generated config; npx depcruise src --config generated.cjs
```
