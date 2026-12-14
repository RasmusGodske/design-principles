---
type: how-to-guide
title: documentation-placement.elevated-doc-marked — Script sketch
description: How a check for documentation-placement.elevated-doc-marked can be shaped with Script tooling.
---

# documentation-placement.elevated-doc-marked — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same).

```js
// elevated documents carry tags: [elevated-because-scattered] in frontmatter, in a known folder
for (const f of globSync('docs/elevated/**/*.md')) if (!frontmatter(f)?.tags?.includes('elevated-because-scattered')) fail(f, 'not marked as elevated');
```
