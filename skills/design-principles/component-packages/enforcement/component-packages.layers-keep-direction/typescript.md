---
type: how-to-guide
title: component-packages.layers-keep-direction — TypeScript sketch
description: How a check for component-packages.layers-keep-direction can be shaped with TypeScript tooling.
---

# component-packages.layers-keep-direction — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

dependency-cruiser `forbidden` rules, or the equivalent `no-restricted-imports` patterns.

```js
// .dependency-cruiser.cjs
forbidden: [
  { name: 'generic-not-domain', severity: 'error', from: { path: '^packages/ui' }, to: { path: '^packages/domain' } },
  { name: 'primitives-not-patterns', severity: 'error', from: { path: '^packages/ui/primitives' }, to: { path: '^packages/ui/patterns' } },
]
```
