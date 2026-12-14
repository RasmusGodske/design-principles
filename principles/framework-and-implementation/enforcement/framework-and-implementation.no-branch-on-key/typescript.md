---
type: lookup-reference
title: framework-and-implementation.no-branch-on-key in TypeScript
description: "ESLint no-restricted-syntax over the framework folder."
---

# framework-and-implementation.no-branch-on-key in TypeScript

ESLint no-restricted-syntax over the framework folder.

```ts
// eslint override for src/framework/**
'no-restricted-syntax': ['error',
  { selector: "SwitchStatement > MemberExpression.discriminant[property.name='key']",
    message: 'Branching on an implementation key: declare a contract method instead.' },
  { selector: "BinaryExpression[operator=/^[!=]==?$/] > MemberExpression[property.name='key']",
    message: 'Comparing an implementation key.' }]
```
