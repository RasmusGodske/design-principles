---
type: binding-rule
title: Module Dependency Boundaries
description: How a module declares which imports are allowed (depends_on) and forbidden (must_not_depend_on) in its README frontmatter, and the semantics a checker enforces — default-deny, subtree matching, self-imports, models closed to outsiders, public surface only between neighbours, and the baseline.
---

# Module Dependency Boundaries

Module boundaries (see the [main convention](README.md)) are only as real as something that checks them. This page is the declaration format and the semantics a checker enforces. Which tool does the checking is the [framework examples](examples/)'s business; the rules below are what any checker must implement.

## Why this exists

A module's `README.md` can *assert* "I never import a concrete engine's types" while its own files quietly do exactly that — prose drifts from code with nobody noticing until a second implementation tries to slot in and can't, because the first one leaked into the "shared" contract. Declaring the contract in frontmatter and checking it mechanically turns that drift into a same-turn failure instead of a design review nobody scheduled.

## The declaration format

Lives in each module's `README.md` frontmatter, alongside `type`/`title`/`description`:

```yaml
---
type: module-orientation
title: Billing
description: "…"

depends_on:
  - paths: [payment-gateways/public/**]
    description: Charges the customer's card through whichever gateway is configured.
  - paths: [legacy/customer, legacy/tenant-scope]
    description: Legacy tenant plumbing.

must_not_depend_on:
  - paths: [payment-gateways/modules/gateway-a/**]
    reason: Billing must work with any gateway, not just one.
    instead: Resolve the gateway from configuration through the family's registry and call it through the shared contract.
---
```

`description` on a `depends_on` entry, and `reason` + `instead` on a `must_not_depend_on` entry, are load-bearing — they're the sentence that makes a wrong import feel wrong to the next reader (human or agent), not bookkeeping to fill in after the fact.

A declaration is permission, not justification. Before declaring a dependency on another module, run the [ownership test](../detachable-domain/README.md#the-ownership-test): if any answer points at the other module, the code moves there instead.

## Semantics

| Rule | Behaviour |
|---|---|
| **Default-deny** | Any cross-module import not covered by a `depends_on` pattern → failure |
| **Matching** | Exact by default. `foo/**` matches everything strictly beneath `foo`, never `foo` itself |
| **Overlap** | A pattern covered by both lists → hard configuration error. `must_not_depend_on` is never overridable, and the overlap itself cannot be baselined |
| **Scope** | A README governs only its own module's DIRECT files — never files under a nested `modules/`, which belongs to that sub-module |
| **Inheritance** | None, in either direction. Sub-modules are peers and declare for themselves |
| **Third-party** | Governed the same way as everything else — no shared "always allowed" substrate list |
| **Depth** | Direct imports only. Following a type through a published data class to its own imports is a known, documented gap |
| **Tests** | Not governed |
| **Outside the modules root** | Not governed — legacy code outside it is grandfathered |
| **Code-free module** | A module with a README and no code passes trivially |
| **Discovery** | Recurses arbitrarily-nested `modules/` directories — depth is never assumed |

### Self-imports

Only a module's **own direct files** are self-imports — no declaration needed. Everything else is an ordinary cross-module edge, including reach in directions that might look "free" at first glance:

- A **parent** importing a descendant sub-module's `public/` surface still needs a declaration. Sub-modules are public peers, not territory a parent inherits. If declarations flowed downward, a parent could widen every descendant's boundary at once without a single edit to any of their READMEs — the silent widening this convention exists to prevent. A parent orchestrating its own sub-modules is a real and common shape, and it declares that dependency exactly like any other cross-module edge.
- A **sibling** sub-module needs a declaration, same as any unrelated module.
- A sub-module reaching **up** to its parent's own files needs a declaration too.
- Reaching into a descendant's **internal** (non-`public`) directory needs a declaration as well — same as its `public` surface, no special case (and no README should legitimately declare one, since internals aren't a published contract).

In short: namespace hierarchy is a filesystem/discovery detail, not a permission. The only free reach is a module importing something that lives directly under its own namespace, outside any nested `modules/` directory.

### Models are closed to everyone outside the module

A module's `models/` are its inside for **every** class outside the module, wherever that class sits: a legacy controller, service or job outside the modules root included, not only a parent, a child or a sibling. Outsiders ask the owning module's `public/services` (reads return data classes, or models to legacy callers that still need one) and write through its write service. One exception: **a model may import another module's model** (a relation, a cast, an eager-load), because that is what an ORM relation is; factories, traits and every other class are not covered by it. The check fails the build on a new import, and its baseline lists the existing ones and only shrinks.

### Parent, child and sibling: `public/` only

A declaration decides *whether* a module may reach a neighbour in the tree; this rule decides *what* it may reach:

| Edge | Allowed | Never |
|---|---|---|
| A parent and its own sub-module | the sub-module's `public/` | the sub-module's inside |
| A sub-module and its parent | the parent's `public/` (a contract or data type the parent publishes) | the parent's inside |
| Two siblings | each other's `public/` | each other's inside |

The inside is everything outside `public/`: `services/`, `models/`, `data/`, `entrypoints/` and the rest. A module built before the public surface was made explicit has no `public/` and publishes its root-level value directories (see [public-surface.md](public-surface.md)), so those count as its `public/`. Each allowed edge is still declared in `depends_on` like any other. A model importing a sibling's model is the one exception (see above). A declaration cannot open an inside: the check fails the build on such an import whatever the README says.

The stricter reading, a sub-module knowing nothing of its parent, is not the rule. "A family never names a member" ([README.md](README.md), "Families") stays a judgement for review: from the tree a family module looks like any other parent.

## Support modules point one way

A module under `support` may depend on other support modules, never on a domain module; domains may depend on support freely. See [support modules](support-modules.md).

## The baseline

A baseline file may suppress **undeclared-import** findings only, so READMEs can be filled in incrementally without a single all-or-nothing pull request. A `must_not_depend_on` hit can **never** enter the baseline — there is no schema field for it, and the checker never routes that finding type through the baseline filter. That is enforced in code, not convention. A baseline only shrinks.

## Enforcement

- A checker that is a separate, framework-free suite: it reads directories and README frontmatter and boots nothing of the application.
- **One test case per module**, plus a graph-wide case: no cycles.
- An editor or agent hook that reports findings for the module you just touched immediately is worth having: the same-turn failure is the point.

## Extractability

A checker for this carries no project-specific knowledge: no hardcoded module names, no domain-aware logic. Everything comes from walking directories and reading frontmatter, parameterized by root namespace and root directory. Keep it that way, so it stays a move, not a rewrite, the day it is shared between projects.
