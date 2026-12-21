---
type: how-to-guide
title: component-packages.component-has-page — TypeScript sketch
description: How a check for component-packages.component-has-page can be shaped with TypeScript tooling.
---

# component-packages.component-has-page — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

A script for the page, plus a test that mounts every example (Vue Test Utils with Vitest).

```js
const examples = import.meta.glob('../**/page/examples/*.vue', { eager: true });
it.each(Object.entries(examples))('%s renders', (path, mod) => {
  expect(() => mount(mod.default)).not.toThrow();   // add an accessibility check here if the project has one
});
```
