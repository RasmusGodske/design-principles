---
type: lookup-reference
title: 'deep-modules.public-surface-only in Rust'
description: 'Let the language enforce what it can with restricted visibility, and check that nobody widens it or imports around it.'
status: written
---

# deep-modules.public-surface-only in Rust

## Approaches

### Restricted visibility, and a check that nobody opens it

**When to pick it.** You use the language's own visibility as the boundary: items are `pub(in crate::modules::<path>)` unless the module's public folder names them, and a module's root keeps its internal submodules private. The compiler then refuses most reach-ins; the check only has to catch someone widening the visibility to make a reach-in compile.

**Trade-offs.** The compiler is the strongest enforcement there is and it costs nothing at run time, but it cannot tell a deliberate `pub` from a lazy one, so a check on top is needed for that. Doing it by import patterns alone (below) works when visibility cannot be restricted, and misses a call made through a re-export.

**Sketch.**

```js
// 1. a module root never opens its internals
for (const m of facts(`${dir}/mod.rs`).mods)
  if (m.public && !['public', 'modules'].includes(m.name))
    problems.push(`${dir}/mod.rs: \`pub mod ${m.name}\` opens the module; keep it private and publish through public/`);

// 2. a plain `pub` item must be named by something under public/
for (const item of itemsOfOwnFiles(dir))
  if (item.visibility === 'pub' && !publishedWords(dir).has(item.name))
    problems.push(`${item.file}: ${item.name} is pub but public/ never names it; use pub(in crate::modules::${path})`);
```

### Forbid imports of the private role folders from outside

**When to pick it.** Visibility cannot express the boundary (a module is a folder of files in a language without module-private items) or you want a second line of defence.

**Trade-offs.** Simple and language-neutral, but it only sees imports of the role folders by name, and it does not notice a type that leaks through a signature.

**Sketch.**

```js
const PRIVATE = ['services', 'models', 'data', 'views', 'events', 'jobs'];
for (const { path, line } of usesOfOtherModules(file)) {
  const role = path.split('::').find((s) => PRIVATE.includes(s));
  if (role && !path.includes('::public::'))
    problems.push(`${file}:${line} imports ${role} of ${moduleOf(path)}: only its root or public`);
}
```

## Pitfalls

- A module root that re-exports everything with a glob (`pub use services::*`) defeats both checks. Read `pub use` lines as publication, and ask that public/ names what it publishes.
- Exempt the module's tests and its own children by location, not by name, or the check either blocks them or is turned off.
- Handlers have to be public for the routes tree to reach them: publish them through the public folder (a `handlers` module) and let the check see that they are named there, instead of exempting handlers from the check.
