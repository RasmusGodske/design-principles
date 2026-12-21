---
type: how-to-guide
title: component-packages.legacy-rows-complete — TypeScript sketch
description: How a check for component-packages.legacy-rows-complete can be shaped with TypeScript tooling.
---

# component-packages.legacy-rows-complete — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```js
const rows = readFileSync('legacy/README.md', 'utf8').split('\n').filter((l) => l.startsWith('|')).map((l) => l.split('|').map((c) => c.trim()));
for (const file of readFileSync('legacy/LIST.txt', 'utf8').split('\n').filter(Boolean)) {
  const row = rows.find((c) => c[1].includes(file));
  if (!row || !row[2] || !row[3]) { console.error('legacy row incomplete:', file); process.exitCode = 1; }   // file | why | what unblocks it
}
```
