---
type: how-to-guide
title: component-packages.package-imports-listed-only — TypeScript sketch
description: How a check for component-packages.package-imports-listed-only can be shaped with TypeScript tooling.
---

# component-packages.package-imports-listed-only — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```js
// packages/ui/eslint.config.js (eslint-plugin-import)
{ rules: { 'import/no-extraneous-dependencies': ['error', { packageDir: __dirname }] } }
```
