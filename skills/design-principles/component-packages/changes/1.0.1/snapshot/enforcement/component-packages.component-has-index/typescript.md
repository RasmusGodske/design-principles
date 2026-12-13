---
type: how-to-guide
title: component-packages.component-has-index — TypeScript sketch
description: How a check for component-packages.component-has-index can be shaped with TypeScript tooling.
---

# component-packages.component-has-index — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```js
import { readdirSync, existsSync } from 'node:fs';
for (const dir of readdirSync('packages/ui/components', { withFileTypes: true }).filter((d) => d.isDirectory())) {
  if (!existsSync(`packages/ui/components/${dir.name}/index.ts`)) { console.error('no index:', dir.name); process.exitCode = 1; }
}
```
