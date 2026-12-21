---
type: lookup-reference
title: 'url-paths-are-a-tree.no-middleware-opt-out in Rust'
description: 'Parse the source and fail on any call that removes middleware a parent prefix added.'
status: written
---

# url-paths-are-a-tree.no-middleware-opt-out in Rust

## Approaches

### Fail on the removing calls, everywhere

**When to pick it.** The framework offers a call that removes inherited middleware, and the rule is that nothing ever uses it. There is nothing to configure: the names are the whole check.

**Trade-offs.** It is a few lines once the repository can ask "which methods are called" (the scanner of the neighbouring page). It cannot see an opt-out made some other way, such as a middleware that checks the path itself and steps aside; that needs review.

**Sketch.**

```js
const REMOVES = new Set(['without_middleware', 'exclude_middleware']);

export function run(allFacts) {
  const problems = [];
  for (const [file, facts] of allFacts)            // every file, barrels included
    for (const call of facts.calls)
      if (call.kind === 'method' && REMOVES.has(call.name))
        problems.push({ file, line: call.line,
          message: `.${call.name}( removes a parent prefix's middleware: move the route under the prefix that fits` });
  return problems;
}
```

## Pitfalls

- Do not exempt the barrel (the group file). It is where an opt-out is most tempting and most damaging, and a fixture that fails there is what keeps the check honest.
- Match on the parsed method name, not on the text: the words appear in comments and docs explaining why they are forbidden, and a text search flags the explanation.
- Say in the message what to do (move the route), or the next person adds the call to an allow list.
