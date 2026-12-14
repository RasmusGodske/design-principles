---
type: how-to-guide
title: working-agreements.root-index-lists-all — Script sketch
description: How a check for working-agreements.root-index-lists-all can be shaped with Script tooling.
---

# working-agreements.root-index-lists-all — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
const index = read('working-agreements/index.md');
for (const f of agreementFiles) if (!linksTo(index, f)) fail(f, 'not linked from the root index');
```
