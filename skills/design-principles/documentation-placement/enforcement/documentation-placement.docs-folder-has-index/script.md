---
type: how-to-guide
title: documentation-placement.docs-folder-has-index — Script sketch
description: How a check for documentation-placement.docs-folder-has-index can be shaped with Script tooling.
---

# documentation-placement.docs-folder-has-index — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same).

```js
for (const dir of docsDirs()) {
  const idx = ['README.md', 'index.md'].map((n) => path.join(dir, n)).find(existsSync);
  if (!idx) { fail(dir, 'no index'); continue; }
  for (const f of readdirSync(dir)) if (f !== path.basename(idx) && !read(idx).includes(f)) fail(idx, `does not list ${f}`);
}
```
