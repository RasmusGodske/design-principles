---
type: how-to-guide
title: explicit-events.no-watcher-requests — TypeScript sketch
description: How a check for explicit-events.no-watcher-requests can be shaped with TypeScript tooling.
---

# explicit-events.no-watcher-requests — TypeScript sketch

A suggestion for the shape of the check, not an implementation.

ESLint `no-restricted-syntax` with an esquery selector (the callee names are the project's request helpers).

```js
// eslint.config.js
{ rules: { 'no-restricted-syntax': ['error', {
    selector: "CallExpression[callee.name=/^(watch|watchEffect|watchPostEffect)$/] CallExpression[callee.name=/^(fetch|request|navigate|submit|reload)$/]",
    message: 'No request from a watcher: make it in the handler of the event behind the change.',
}, {
    selector: "CallExpression[callee.name=/^watch/] CallExpression[callee.property.name=/^(get|post|put|patch|delete|visit|reload)$/]",
    message: 'No request from a watcher.',
}] } }
```

Allowed exceptions (URL sync, local storage, outside library) carry an `eslint-disable-next-line` with the reason.
