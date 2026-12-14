---
type: lookup-reference
title: 'acting-on-behalf.actor-passed-explicitly in Rust'
description: 'A suggested shape for checking this rule in Rust.'
---

# acting-on-behalf.actor-passed-explicitly in Rust

A small text check over the on-behalf folder, run in CI; fail with file:line.

```js
for (const f of walk('src/services/on_behalf'))
  for (const [n, line] of lines(f))
    if (/\b(session|headers?\(|cookies?|current_user)\b/.test(line))
      fail(f + ':' + n + ' reads who is asking instead of receiving the actor');
```

A parser-based check (the `syn` crate) gives fewer false positives than a regex.
