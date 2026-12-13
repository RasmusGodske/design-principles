---
type: how-to-guide
title: component-packages.package-is-pure — TypeScript sketch
description: How a check for component-packages.package-is-pure can be shaped with TypeScript tooling.
---

# component-packages.package-is-pure — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

ESLint `no-restricted-imports` in the package's own config.

```js
// packages/ui/eslint.config.js
{ rules: { 'no-restricted-imports': ['error', { patterns: [
    { group: ['@app/*', '@domain/*'], message: 'A package never imports the application.' },
    { group: ['axios', 'ky', '**/routes', '**/wayfinder/*'], message: 'A package knows nothing of the server.' },
] }] } }
```

Leave out any `paths` alias to the application in the package's `tsconfig.json` and `vitest.config.ts`.
