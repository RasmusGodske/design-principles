---
type: lookup-reference
title: deep-modules.public-surface-only in Python
description: "import-linter: forbid importing the internal packages of another module."
---

# deep-modules.public-surface-only in Python

import-linter: forbid importing the internal packages of another module.

```python
# .importlinter
[importlinter:contract:billing-inside]
name = Billing internals are private
type = forbidden
source_modules = app.modules.invoicing
forbidden_modules = app.modules.billing.services
                    app.modules.billing.models
# one contract per module, generated from the module list
```
