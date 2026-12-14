---
type: how-to-guide
title: component-packages.legacy-only-shrinks — TypeScript sketch
description: How a check for component-packages.legacy-only-shrinks can be shaped with TypeScript tooling.
---

# component-packages.legacy-only-shrinks — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```bash
# CI: disk == list, and list \ base-list == {}
diff <(cd resources/js/legacy && git ls-files | sort) <(sort legacy/LIST.txt)
comm -13 <(git show origin/main:legacy/LIST.txt | sort) <(sort legacy/LIST.txt) | (! grep .)
```
