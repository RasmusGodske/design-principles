---
type: how-to-guide
title: documentation-placement.no-process-identifiers — Script sketch
description: How a check for documentation-placement.no-process-identifiers can be shaped with Script tooling.
---

# documentation-placement.no-process-identifiers — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same).

```js
const patterns = JSON.parse(read('.doc-lint.json')).processIdentifiers;   // e.g. ["[Ss]print \\d+", "\\bTASK-\\d+\\b"]
for (const f of durableDocs()) for (const p of patterns) if (new RegExp(p).test(read(f))) fail(f, `matches ${p}`);
```
