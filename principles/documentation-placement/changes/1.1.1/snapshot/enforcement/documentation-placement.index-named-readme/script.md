---
type: how-to-guide
title: documentation-placement.index-named-readme — Script sketch
description: How a check for documentation-placement.index-named-readme can be shaped with Script tooling.
---

# documentation-placement.index-named-readme — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same).

```js
const toolRoots = ['site/'];   // subtrees where a tool forces its own index name
for (const f of globSync('**/*.md', { exclude: ignored })) {
  if (/(^|\/)(index|notes|status)\.md$/i.test(f) && !toolRoots.some((r) => f.startsWith(r))) fail(f, 'use README.md');
}
```
