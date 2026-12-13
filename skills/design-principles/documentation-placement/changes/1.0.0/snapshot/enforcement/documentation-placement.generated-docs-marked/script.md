---
type: how-to-guide
title: documentation-placement.generated-docs-marked — Script sketch
description: How a check for documentation-placement.generated-docs-marked can be shaped with Script tooling.
---

# documentation-placement.generated-docs-marked — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same).

```js
for (const f of globSync('docs/generated/**/*.md')) if (!/generated.{0,10}do not hand-edit/i.test(read(f).slice(0, 400))) fail(f, 'missing generated marker');
```
