---
type: how-to-guide
title: working-agreements.link-says-when — Script sketch
description: How a check for working-agreements.link-says-when can be shaped with Script tooling.
---

# working-agreements.link-says-when — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
for (const line of indexLines) if (isAgreementLink(line) && !/:\s*read (when|always)\b/i.test(line)) fail(line, 'no read-when');
```
