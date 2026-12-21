---
type: lookup-reference
title: 'url-paths-are-a-tree.uniform-middleware-per-prefix in Rust'
description: 'Make uniformity structural: one group file per prefix sets the middleware, every route file must be declared by it, and nothing may opt out.'
status: written
---

# url-paths-are-a-tree.uniform-middleware-per-prefix in Rust

## Approaches

### Make the folder tree the prefix tree, and check the tree

**When to pick it.** Routes are registered in code (not read from a file), and you can choose where route files live. Put one folder per prefix, one group file (`mod.rs`) in it that alone sets the middleware, and route files beside it that only list routes. Then "every route under the prefix has the same middleware" is true by construction, and the check only has to keep the construction intact.

**Trade-offs.** It needs the layout to be agreed first, and a route cannot be moved without moving its file. In return nobody reads route lists to review protection: a reviewer reads a handful of group files. Comparing the effective middleware of every registered route at runtime also works, but only after the application boots, and it reports a difference without saying where it comes from.

**Sketch.** Three small checks, all over parsed facts:

```js
// 1. route files never set middleware, prefixes or limits
if (!file.endsWith('/mod.rs'))
  for (const c of facts.calls)
    if (['prefix', 'middleware', 'without_middleware'].includes(c.name))
      problems.push(`${file}:${c.line} set only in the group file`);

// 2. a route file is declared by the group file beside it, or its routes do not exist
const group = facts_of(`${dir}/mod.rs`);
if (!group.mods.some((m) => m.name === stem(file)))
  problems.push(`${file}: never declared in ${dir}/mod.rs`);

// 3. nothing opts out (see the no-opt-out page)
```

## Pitfalls

- A route file that nobody declares compiles and passes every test that does not hit its paths: its routes just do not exist. The "declared by the group file" check is what catches the most common way a prefix quietly loses a route.
- Say in the group file which middleware the prefix has, once, in a place a reviewer opens; do not make the reviewer reconstruct it.
- Text matching on `mod name;` lines breaks on comments and on `#[cfg]`-gated modules. Read the parsed module declarations.
