---
type: how-to-guide
title: discoverable-knowledge.type-from-vocabulary — Script sketch
description: How a check for discoverable-knowledge.type-from-vocabulary can be shaped with Script tooling.
---

# discoverable-knowledge.type-from-vocabulary — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
const TYPES = new Set(['index', 'concept-explainer', 'how-to-guide', 'lookup-reference', 'module-orientation', 'binding-rule', 'research-record']);
for (const f of governedFiles()) if (!TYPES.has(frontmatter(f)?.type)) warn(f, `unknown type`);
```
