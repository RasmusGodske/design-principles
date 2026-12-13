---
type: how-to-guide
title: documentation-placement.generated-docs-kept-apart — Script sketch
description: How a check for documentation-placement.generated-docs-kept-apart can be shaped with Script tooling.
---

# documentation-placement.generated-docs-kept-apart — Script sketch

A suggestion for the shape of the check, not an implementation.

```js
for (const f of globSync('docs/generated/**/*')) if (!/generated.{0,10}do not hand-edit/i.test(read(f).slice(0, 400))) fail(f, 'hand-written file in the generated area');
```
