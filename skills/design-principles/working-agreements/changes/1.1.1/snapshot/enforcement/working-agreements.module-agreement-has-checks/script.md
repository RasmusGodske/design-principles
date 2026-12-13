---
type: how-to-guide
title: working-agreements.module-agreement-has-checks — Script sketch
description: How a check for working-agreements.module-agreement-has-checks can be shaped with Script tooling.
---

# working-agreements.module-agreement-has-checks — Script sketch

A suggestion for the shape of the check, not an implementation.

A lint script over the markdown files (Node, Python or shell; the shape is the same). It reads frontmatter and links with a small parser or a regular expression.

```js
for (const f of moduleAgreementFiles) if (!/^## Checks before changing this part\n+1\. /m.test(read(f))) fail(f, 'no numbered checks');
```

Whether each check is concrete and verifiable stays a review question.
