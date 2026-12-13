---
type: how-to-guide
title: working-agreements.rule-has-level — Script sketch
description: How a check for working-agreements.rule-has-level can be shaped with Script tooling.
---

# working-agreements.rule-has-level — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
const levels = /^## (What an agent decides alone|Say it in the pull request|Ask first|Checks before changing this part)$/m;
for (const f of agreementFiles) for (const h of headings(f, 2)) if (!levels.test(`## ${h}`)) fail(f, `unknown section: ${h}`);
```
