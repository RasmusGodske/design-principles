---
type: how-to-guide
title: working-agreements.placed-in-known-folder — Script sketch
description: How a check for working-agreements.placed-in-known-folder can be shaped with Script tooling.
---

# working-agreements.placed-in-known-folder — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
// agreements are files named *.md under any folder called working-agreements
const found = globSync('**/working-agreements/**/*.md', { exclude: (p) => p.includes('node_modules') });
for (const f of found) {
  const ok = /^working-agreements\/[^/]+\.md$/.test(f) || /\/working-agreements\/[^/]+\.md$/.test(f);
  if (!ok) fail(f, 'agreement in an unexpected place');
}
```
