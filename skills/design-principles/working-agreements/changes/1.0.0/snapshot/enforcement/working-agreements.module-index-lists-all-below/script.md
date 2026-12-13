---
type: how-to-guide
title: working-agreements.module-index-lists-all-below — Script sketch
description: How a check for working-agreements.module-index-lists-all-below can be shaped with Script tooling.
---

# working-agreements.module-index-lists-all-below — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
for (const f of agreementFiles) {
  for (const readme of moduleReadmesAbove(f)) if (!linksTo(read(readme), f)) fail(readme, `does not link ${f}`);
}
```
