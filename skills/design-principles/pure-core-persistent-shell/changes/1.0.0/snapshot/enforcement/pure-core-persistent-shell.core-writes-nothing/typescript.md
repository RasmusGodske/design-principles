---
type: lookup-reference
title: pure-core-persistent-shell.core-writes-nothing in TypeScript
description: "ESLint no-restricted-imports on the core folder."
---

# pure-core-persistent-shell.core-writes-nothing in TypeScript

ESLint no-restricted-imports on the core folder.

```ts
// override for src/**/core/**
'no-restricted-imports': ['error', { patterns: ['**/db/**', '**/queue/**', 'node:fs', 'node:http'] }]
```
