---
type: how-to-guide
title: discoverable-knowledge.title-matches-heading — Script sketch
description: How a check for discoverable-knowledge.title-matches-heading can be shaped with Script tooling.
---

# discoverable-knowledge.title-matches-heading — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
for (const f of governedFiles()) if (frontmatter(f)?.title !== firstHeading(f)) fail(f, 'title and first heading differ');
```
