---
type: how-to-guide
title: explicit-events.baseline-only-shrinks — TypeScript sketch
description: How a check for explicit-events.baseline-only-shrinks can be shaped with TypeScript tooling.
---

# explicit-events.baseline-only-shrinks — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

ESLint 9.24+ can record bulk suppressions in `eslint-suppressions.json`. A CI step compares counts with the base branch:

```bash
git show origin/main:eslint-suppressions.json > /tmp/base.json
node -e '
  const n = (f) => Object.values(require(f)).reduce((a, v) => a + Object.values(v).reduce((b, r) => b + r.count, 0), 0);
  if (n("./eslint-suppressions.json") > n("/tmp/base.json")) { console.error("baseline grew"); process.exit(1); }
'
```
