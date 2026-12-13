---
type: binding-rule
title: explicit-names.boolean-prefix — TypeScript
description: A sketch of the check for explicit-names.boolean-prefix in TypeScript; adapt names and paths to the project.
---

# explicit-names.boolean-prefix — TypeScript

```jsonc
{
  "@typescript-eslint/naming-convention": [
    "error",
    { selector: ["variable", "property", "parameter"], types: ["boolean"], format: ["PascalCase"], prefix: ["is", "has", "may", "can"] },
  ],
}
```

This covers boolean-typed names; a boolean-returning method needs a custom rule or a code review.