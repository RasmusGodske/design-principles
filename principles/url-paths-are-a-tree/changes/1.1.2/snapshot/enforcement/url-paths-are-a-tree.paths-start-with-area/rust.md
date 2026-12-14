---
type: lookup-reference
title: 'url-paths-are-a-tree.paths-start-with-area in Rust'
description: 'Make the only place a route can be written the folder tree of the areas, and fail on routes written anywhere else.'
status: written
---

# url-paths-are-a-tree.paths-start-with-area in Rust

## Approaches

### Allow routes in one tree only, and check nothing lives elsewhere

**When to pick it.** Routes are registered in code. Instead of reading every final path, remove the places a path could be written from: one folder per kind and area, a group file in each that sets the prefix, and a check that no other file registers routes. A path that does not start with an area then has nowhere to come from.

**Trade-offs.** It proves where routes are written, not what the final strings are: a group file that sets a wrong prefix still passes (add a check that the prefix equals the folder name if that matters). Reading the final paths from the booted application checks the strings exactly, but is later in the pipeline and tells you less about where to fix.

**Sketch.**

```js
// no old single routes file, no module-level route folders
if (existsSync('src/routes.rs')) problems.push('src/routes.rs: routes live in src/routes/<kind>/');
for (const dir of moduleDirs)
  if (existsSync(`${dir}/routes`)) problems.push(`${dir}/routes: a module has no routes of its own`);

// only the declared kinds and the barrel sit in the routes folder
for (const entry of readdirSync('src/routes'))
  if (!(KINDS.includes(entry) || entry === 'mod.rs'))
    problems.push(`src/routes/${entry}: only mod.rs and ${KINDS.join(', ')}`);
```

## Pitfalls

- A route file that the group file never declares is not an error for the compiler and its routes do not exist: check declaration too (see the uniform-middleware page).
- A module that needs a route points it out through its public surface and the routes tree lists it; do not let the module register routes "just this once", it is how the tree stops being the whole list.
- Keep the kinds list short and in one place. Each kind is an area whose paths someone outside may fix, and every new one should be a visible decision.
