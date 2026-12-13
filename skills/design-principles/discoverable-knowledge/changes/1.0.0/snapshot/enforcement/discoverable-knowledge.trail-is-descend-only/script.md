---
type: how-to-guide
title: discoverable-knowledge.trail-is-descend-only — Script sketch
description: How a check for discoverable-knowledge.trail-is-descend-only can be shaped with Script tooling.
---

# discoverable-knowledge.trail-is-descend-only — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
for (const idx of indexFiles()) for (const target of localMarkdownLinks(idx)) {
  const rel = path.relative(path.dirname(idx), target);
  const depth = rel.split(path.sep).length;
  if (depth > 2 || (depth === 2 && !isIndex(target))) fail(idx, `skips a level: ${target}`);
}
```

Lateral links from content nodes are not covered by this check.
