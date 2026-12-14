---
type: binding-rule
title: concept-families.family-noun-in-name — TypeScript
description: A sketch of the check for concept-families.family-noun-in-name in TypeScript; adapt names and paths to the project.
---

# concept-families.family-noun-in-name — TypeScript

```jsonc
// eslint.config.js: a naming rule scoped to the family's folder
{
  files: ["src/report/export/**/*.ts"],
  rules: {
    "@typescript-eslint/naming-convention": [
      "error",
      { selector: "class", format: ["PascalCase"], custom: { regex: "Export$", match: true } },
    ],
  },
}
```