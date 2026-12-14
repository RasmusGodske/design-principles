---
type: how-to-guide
title: component-packages.domain-not-connected — TypeScript sketch
description: How a check for component-packages.domain-not-connected can be shaped with TypeScript tooling.
---

# component-packages.domain-not-connected — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```js
// .dependency-cruiser.cjs
forbidden: [{ name: 'domain-stays-pure', severity: 'error',
  from: { path: '^packages/domain' }, to: { path: '^(resources/js/connected|resources/js/legacy)' } }]
```
