---
type: how-to-guide
title: discoverable-knowledge.reachable-from-root — Script sketch
description: How a check for discoverable-knowledge.reachable-from-root can be shaped with Script tooling.
---

# discoverable-knowledge.reachable-from-root — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
const seen = new Set(); const queue = ['README.md'];
while (queue.length) { const f = queue.pop(); if (seen.has(f)) continue; seen.add(f); queue.push(...localMarkdownLinks(f)); }
for (const f of governedFiles()) if (!seen.has(f)) fail(f, 'orphan: not reachable from README.md');
```

`governedFiles()` is the markdown set minus the excluded self-discovering areas (working documents, generated output, vendored trees, tool configuration).
