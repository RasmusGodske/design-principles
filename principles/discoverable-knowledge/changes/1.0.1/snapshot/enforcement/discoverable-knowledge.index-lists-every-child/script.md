---
type: how-to-guide
title: discoverable-knowledge.index-lists-every-child — Script sketch
description: How a check for discoverable-knowledge.index-lists-every-child can be shaped with Script tooling.
---

# discoverable-knowledge.index-lists-every-child — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
for (const dir of directoriesWithIndex()) {
  const links = new Set(localMarkdownLinks(indexOf(dir)));
  for (const f of siblingsAndChildIndexes(dir)) if (!links.has(f)) fail(indexOf(dir), `does not link ${f}`);
}
```
