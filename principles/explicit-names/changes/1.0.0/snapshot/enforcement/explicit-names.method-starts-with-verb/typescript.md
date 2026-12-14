---
type: binding-rule
title: explicit-names.method-starts-with-verb — TypeScript
description: A sketch of the check for explicit-names.method-starts-with-verb in TypeScript; adapt names and paths to the project.
---

# explicit-names.method-starts-with-verb — TypeScript

```jsonc
// eslint.config.js
{
  rules: {
    "@typescript-eslint/naming-convention": [
      "error",
      { selector: "method", format: ["camelCase"], custom: { regex: "^(get|list|build|create|update|remove|is|has|may|can)[A-Z]", match: true } },
    ],
  },
}
```