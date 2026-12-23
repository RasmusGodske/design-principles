---
type: lookup-reference
title: Same Thing, Same Way — rules
description: Every rule of Same Thing, Same Way, each as one statement with its stable key.
---

# Same Thing, Same Way — rules

## Rules

- `same-thing-same-way.shared-components-only`: A page is built from the project's shared components, not from raw building blocks of its own.
  Applies when: the project has pages, screens, modals or components that people use.
- `same-thing-same-way.new-says-why`: A new shared component or layout names the closest existing one, and why it was not enough.
  Applies when: the project has pages, screens, modals or components that people use.
- `same-thing-same-way.same-name`: The same act has the same name on every page.
  Applies when: the project has pages, screens, modals or components that people use.
- `same-thing-same-way.same-place`: A page's own actions sit in the one place the project agreed for them.
  Applies when: the project has pages, screens, modals or components that people use.

## Retired

- `same-thing-same-way.shared-layouts`: retired: every page using a shared page layout is now `shells-and-page-layouts.every-page-has-both` and `shells-and-page-layouts.picked-from-the-list`, which own the rule; kept so the key is never reused.
