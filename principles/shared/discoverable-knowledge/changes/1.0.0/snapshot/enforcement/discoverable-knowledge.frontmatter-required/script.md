---
type: how-to-guide
title: discoverable-knowledge.frontmatter-required — Script sketch
description: How a check for discoverable-knowledge.frontmatter-required can be shaped with Script tooling.
---

# discoverable-knowledge.frontmatter-required — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
for (const f of governedFiles()) {
  const fm = frontmatter(f);
  for (const k of ['type', 'title', 'description']) if (!fm?.[k]) fail(f, `missing ${k}`);
}
```
