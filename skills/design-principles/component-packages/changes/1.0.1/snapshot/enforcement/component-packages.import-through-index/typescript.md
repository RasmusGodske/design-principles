---
type: how-to-guide
title: component-packages.import-through-index — TypeScript sketch
description: How a check for component-packages.import-through-index can be shaped with TypeScript tooling.
---

# component-packages.import-through-index — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```js
// the app's eslint.config.js
{ rules: { 'no-restricted-imports': ['error', { patterns: [{
    group: ['**/components/*/*', '!**/components/*/*.fixtures', '!**/components/*/*.harness'],
    message: 'Import the component folder, not a file in it.' }] }] } }
```

Inside the package, a short script walks the same rule over relative imports.
