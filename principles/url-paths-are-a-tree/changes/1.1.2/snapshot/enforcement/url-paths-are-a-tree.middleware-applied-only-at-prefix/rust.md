---
type: lookup-reference
title: 'url-paths-are-a-tree.middleware-applied-only-at-prefix in Rust'
description: 'Parse the source and fail on a call that attaches middleware outside the routes tree; the lessons from a check that was built and proven.'
status: written
---

# url-paths-are-a-tree.middleware-applied-only-at-prefix in Rust

## Approaches

### Parse the source once, ask the parse

**When to pick it.** The repository already runs checks in CI and more than a couple of them need to know what the Rust code *does* (which methods are called, which paths are named), not what the text says. One scanner turns each file into facts, and each rule is a small function over them.

**Trade-offs.** A scanner is a small program to build and keep (about the size of the checks it serves), and CI needs a Rust toolchain to run it, but every later check is a few lines and none of them can be fooled by a comment or a string. A text search is faster to write and cheaper to run, and it is wrong in both directions, see the pitfalls.

**Sketch.** The scanner, with the `syn` crate, records every method call with its name, its line and its arguments as text:

```rust
use syn::{visit::{self, Visit}, ExprMethodCall};

struct Calls { found: Vec<Call> }
struct Call { name: String, line: usize, args: Vec<String> }

impl<'ast> Visit<'ast> for Calls {
    fn visit_expr_method_call(&mut self, call: &'ast ExprMethodCall) {
        self.found.push(Call {
            name: call.method.to_string(),
            line: call.method.span().start().line,
            args: call.args.iter().map(|a| quote::quote!(#a).to_string()).collect(),
        });
        visit::visit_expr_method_call(self, call);
    }
}
```

and the check is a function over those facts, outside the routes tree only:

```js
const ATTACHING = new Set(['middleware', 'prefix', 'without_middleware']);
for (const [file, facts] of allFacts) {
  if (file.startsWith('src/routes/')) continue;                 // the one place that may
  for (const call of facts.calls)
    if (ATTACHING.has(call.name))
      problems.push(`${file}:${call.line} .${call.name}( outside the routes tree`);
}
```

## Pitfalls

- A text search for `.middleware(` finds the word in comments, doc examples and strings, and misses a call split across lines. Parse instead; the parser never shows a comment, and a macro's tokens are read as tokens.
- `.append(` and `.prepend(` also exist on lists. Count them as attaching only when their argument looks like middleware (a name ending in a middleware word, a rate-limit type), or the check cries wolf on every `Vec`.
- The scanner needs the `span-locations` feature of its tokenizer crate to know line numbers; without it every report says line 0.
- Exempt the entry point by what it does (it passes exactly the routes tree's middleware function and nothing else), not by exempting the file.
