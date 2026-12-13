---
type: how-to-guide
title: documentation-placement.docs-folder-has-several-files — Script sketch
description: How a check for documentation-placement.docs-folder-has-several-files can be shaped with Script tooling.
---

# documentation-placement.docs-folder-has-several-files — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same).

```js
for (const dir of globSync('**/Docs', { exclude: ignored })) {
  const files = readdirSync(dir).filter((f) => f.endsWith('.md') && !/^(README|index)\.md$/.test(f));
  if (files.length < 2) fail(dir, 'a docs directory with fewer than two files: keep it as one README');
}
```
