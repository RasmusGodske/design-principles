---
type: lookup-reference
title: 'deep-modules.no-dependency-cycles in Rust'
description: 'Build the graph of the modules'' real imports and find a ring; optionally give modules levels so that edges only point down.'
status: written
---

# deep-modules.no-dependency-cycles in Rust

## Approaches

### Search the import graph for a ring

**When to pick it.** The modules already have a checked list of what they use (the dependencies-declared page), so the graph exists. A depth-first walk with "open" and "done" marks finds a ring and the path that closes it.

**Trade-offs.** It finds rings after they exist, and the report says which modules form one; it does not say which edge is the mistake. It needs no extra information in the READMEs.

**Sketch.**

```js
const state = new Map();                         // 'open' while on the current path, 'done' once finished
const visit = (name, trail) => {
  if (state.get(name) === 'done') return;
  if (state.get(name) === 'open') {
    problems.push(`modules depend on each other in a ring: ${[...trail, name].join(' -> ')}`);
    return;
  }
  state.set(name, 'open');
  for (const next of graph.get(name) ?? []) visit(next, [...trail, name]);
  state.set(name, 'done');
};
for (const name of graph.keys()) visit(name, []);
```

### Give every module a level, and let edges point down

**When to pick it.** You want the direction decided by design, not found by accident. Each README states a level (for example foundation, platform, feature, tooling, lowest first); a module may depend on its own level or lower, and nothing depends on the tooling level.

**Trade-offs.** It needs the levels to be agreed and written, and a module that really needs to sit between two levels forces a conversation, which is the point. In exchange the error names the offending edge ("the foundation module `x` depends on a feature module `y`"), and a ring cannot exist without breaking it.

**Sketch.**

```js
const LEVELS = ['foundation', 'platform', 'feature', 'tooling'];
for (const [name, used] of graph)
  for (const other of used) {
    const from = LEVELS.indexOf(levelOf.get(name));
    const to = LEVELS.indexOf(levelOf.get(other));
    if (from >= 0 && to > from)
      problems.push(`${name} (${LEVELS[from]}) depends on ${other} (${LEVELS[to]}): edges point down`);
  }
```

## Pitfalls

- Build the graph from what the code imports, never from the declared lists, or the check can be satisfied by declaring nothing.
- Count a use of your own parent group as no edge; otherwise every child "depends on" its parent and rings appear at once.
- Use the full module path as the node name, so two modules called the same in different groups are not merged.
