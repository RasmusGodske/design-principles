---
type: how-to-guide
title: working-agreements.opens-with-read-when — Script sketch
description: How a check for working-agreements.opens-with-read-when can be shaped with Script tooling.
---

# working-agreements.opens-with-read-when — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
const own = firstLineAfterTitle(f).replace(/^\*\*Read (when|always):\*\*\s*/i, '');
for (const idx of indexesLinking(f)) if (!linkText(idx, f).toLowerCase().includes(own.toLowerCase().slice(0, 60))) fail(f, `differs in ${idx}`);
```
