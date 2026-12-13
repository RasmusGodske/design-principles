---
type: how-to-guide
title: component-packages.no-baseline-in-package — TypeScript sketch
description: How a check for component-packages.no-baseline-in-package can be shaped with TypeScript tooling.
---

# component-packages.no-baseline-in-package — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

```bash
! grep -rEn 'eslint-disable|@ts-ignore|@ts-expect-error' packages/ui packages/domain
jq -e 'keys | map(select(startswith("packages/"))) | length == 0' eslint-suppressions.json
```
