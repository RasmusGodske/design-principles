---
type: how-to-guide
title: component-packages.generic-names-no-product — TypeScript sketch
description: How a check for component-packages.generic-names-no-product can be shaped with TypeScript tooling.
---

# component-packages.generic-names-no-product — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```js
// scripts/no-product-name.mjs: the words come from configuration, so the script names nothing itself
import { readFileSync } from 'node:fs';
import { globSync } from 'node:fs';              // Node 22+
const re = new RegExp(JSON.parse(readFileSync('.product-words.json', 'utf8')).join('|'), 'i');
const bad = globSync('packages/ui/**/*.*').filter((f) => re.test(f) || re.test(readFileSync(f, 'utf8')));
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
```
