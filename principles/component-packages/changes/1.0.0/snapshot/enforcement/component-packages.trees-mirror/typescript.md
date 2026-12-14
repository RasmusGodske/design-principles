---
type: how-to-guide
title: component-packages.trees-mirror — TypeScript sketch
description: How a check for component-packages.trees-mirror can be shaped with TypeScript tooling.
---

# component-packages.trees-mirror — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```js
const front = readdirSync('resources/js/modules'); const back = new Set(readdirSync('app/Modules'));
const missing = front.filter((m) => !back.has(m) && !exceptions.includes(m));   // exceptions: a file that only shrinks
if (missing.length) { console.error(missing); process.exit(1); }
```
