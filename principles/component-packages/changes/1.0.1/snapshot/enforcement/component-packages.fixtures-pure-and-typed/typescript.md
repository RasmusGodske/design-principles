---
type: how-to-guide
title: component-packages.fixtures-pure-and-typed — TypeScript sketch
description: How a check for component-packages.fixtures-pure-and-typed can be shaped with TypeScript tooling.
---

# component-packages.fixtures-pure-and-typed — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```ts
// button.fixtures.ts
import type { ButtonProps } from './button';
export const primary = { label: 'Save', variant: 'primary' } satisfies ButtonProps;
```

Run `tsc --noEmit` for the package in CI; the purity restriction covers the rest.
