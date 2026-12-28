---
type: lookup-reference
title: declared-and-reviewed.undescribed-things-are-found in Kubernetes
description: List every object, take away what the process has in its own inventory and what those objects made, and hold the rest against a short written list.
status: written
---

# declared-and-reviewed.undescribed-things-are-found in Kubernetes

Tried on a small cluster with Flux applying the repository. Other tools that apply a repository have the same parts under other names.

## Approaches

### Everything, less the inventory

**When to pick it.** Always. It runs inside the cluster or beside it, on a schedule, with access that can read.

**Trade-offs.** It reads every object, which took eight seconds for four hundred of them. It must be able to read all kinds, also the names of secrets. It says that something is there, not whether it is harmful.

**Sketch.**

```js
const everything = kindsThatCanBeListed().flatMap((kind) => list(kind));   // fails if one kind cannot be read
const uids = new Set(everything.map((o) => o.metadata.uid));
const id = (o) => [o.metadata.namespace ?? '', o.metadata.name, groupOf(o), o.kind].join('_');

// what the process itself says it made, not what carries its label: anybody can put a label on
const made = new Set(everything
  .filter((o) => o.kind === 'Kustomization' && groupOf(o) === 'kustomize.toolkit.fluxcd.io')
  .flatMap((k) => k.status?.inventory?.entries ?? [])
  .map((entry) => entry.id));
if (made.size === 0) fail('the process says it made nothing: is this the right cluster?');

for (const o of everything) {
  if (made.has(id(o))) continue;
  if ((o.metadata.ownerReferences ?? []).some((owner) => uids.has(owner.uid))) continue;
  if (allowList.matches(o)) continue;
  report(`${o.kind} ${o.metadata.namespace ?? '-'} ${o.metadata.name}, made by ${managersOf(o)}`);
}
for (const line of allowList.unused()) fail(`the list names something that is gone: ${line}`);
```

## Pitfalls

- The first run on an empty cluster found 350 objects, nearly all made by the system for itself: roles, accounts, settings. Write the list from that run, on a cluster nobody has used yet. Written on an old cluster, it hides exactly what it should find.
- Use exact names in the list, not "everything in the system's space". That space is where something undescribed is least noticed. One of the four in the test was put there.
- Some names are made up by the system and change by themselves, such as addresses and leases. Those few need a pattern.
- A label is not proof. An object made by hand and given the label of the process looks like one of its own to a check that reads labels. It is not in the inventory, and was found.
- Objects made by a package manager are not in this inventory. Take its own list of what it installed, and add that.
- Who made an object stands in its managed fields, which are hidden unless asked for. It turns "there is an access nobody knows" into a question to one person.
- Report, and do not delete.
