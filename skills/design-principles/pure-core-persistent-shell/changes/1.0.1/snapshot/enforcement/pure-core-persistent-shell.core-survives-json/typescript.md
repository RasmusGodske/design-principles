---
type: lookup-reference
title: pure-core-persistent-shell.core-survives-json in TypeScript
description: "A vitest or jest test."
---

# pure-core-persistent-shell.core-survives-json in TypeScript

A vitest or jest test.

```ts
test('same result after JSON', () => {
  const input = fixture();
  expect(calculate(JSON.parse(JSON.stringify(input)))).toEqual(calculate(input));
});
```
