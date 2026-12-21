---
type: how-to-guide
title: documentation-placement.templates-single-source — Script sketch
description: How a check for documentation-placement.templates-single-source can be shaped with Script tooling.
---

# documentation-placement.templates-single-source — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same).

```js
const byHash = Map.groupBy(globSync('**/*template*.md', { exclude: ignored }), (f) => sha1(readFileSync(f)));
for (const [, files] of byHash) if (files.length > 1) fail(files.join(', '), 'identical templates: keep one and point to it');
```
