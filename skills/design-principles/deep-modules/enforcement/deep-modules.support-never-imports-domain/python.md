---
type: lookup-reference
title: deep-modules.support-never-imports-domain in Python
description: "import-linter forbidden contract."
---

# deep-modules.support-never-imports-domain in Python

import-linter forbidden contract.

```python
[importlinter:contract:support-not-domain]
name = Support never imports a domain
type = forbidden
source_modules = app.modules.support
forbidden_modules = app.modules.billing
                    app.modules.invoicing
# one line per domain module
```
