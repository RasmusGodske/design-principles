---
type: lookup-reference
title: 'deep-modules.dependencies-declared in Rust'
description: 'Compare the modules and crates a module uses with the ones its README declares, in both directions.'
status: written
---

# deep-modules.dependencies-declared in Rust

## Approaches

### Compare parsed uses with the README's list

**When to pick it.** Each module has a README with frontmatter, and you want the declared list to be the truth: reviewable in one place and kept honest by CI.

**Trade-offs.** It needs the parse (names in `use` and in written-out paths) and a map from a path to the module it lands in; nested modules need the longest-match rule. A grep for `crate::modules::` finds most imports and none of the written-out paths, and flags the ones in comments.

**Sketch.**

```js
const declared = new Set(readme.depends_on.map((d) => d.module));
const used = new Set();
for (const file of ownFiles(moduleName)) {                       // not the nested modules' files
  const named = [...facts(file).uses, ...facts(file).paths];     // `use` lines and written-out paths
  for (const { path, line } of named.filter((n) => n.path.startsWith('crate::modules::'))) {
    const other = moduleOfPath(path, knownModules);               // longest known module path
    if (!other || other === moduleName || moduleName.startsWith(`${other}/`)) continue;
    used.add(other);
    if (!declared.has(other)) problems.push(`${file}:${line} uses ${other}, not in depends_on`);
  }
}
for (const name of declared)
  if (!used.has(name)) problems.push(`${moduleName} declares ${name} but never uses it`);
```

The same loop, over the first segment of each `use`, does the external crates, against a short list of crates every module may use.

## Pitfalls

- Look at the module's own files only. If a parent's check also reads its children, it demands the children's dependencies and every module declares everything.
- A path written out in code (`crate::modules::billing::Invoice::new()`) skips the `use` line. Read both.
- `use views::Thing` inside a module names a sibling file, not a crate. Put the directory's file names in the "not a crate" set, or every internal use looks like an undeclared dependency.
- Name a nested module by its full path (`identity/user`), not its last word: two modules can share a name.
