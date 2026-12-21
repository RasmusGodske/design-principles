---
type: lookup-reference
title: Directories Reference
description: For each module role/directory — its purpose, contents, who may import from it, and when to add it to a module; includes the wiring rule.
---

# Directories Reference

Per-role reference. Each entry covers: purpose, contents, who may import from it, and when to add it to a module.

Directory names are the convention's neutral defaults; a stack [framework examples](examples/) gives the real names (e.g. an `entrypoints/` role split into `http/`, `cli/`, `jobs/`, `listeners/`). The roles and import rules are what transfer.

For the rules about when *optional* directories earn their place, see [`promotion-criteria.md`](promotion-criteria.md).

## Required

### `README.md`

- **Purpose:** Describes what the module hides — the deletion test, written down. *If I removed this module, what complexity would reappear in callers?*
- **Contents:** One paragraph (~3–5 lines). What this module does, its public surface in one sentence, notable invariants or constraints if any.
- **Required:** Yes — every module, including sub-modules.

### `public/services/`

- **Purpose:** The public entry surface for the module. Mutations and orchestrating queries live here.
- **Contents:** Concrete `*Service` classes that outside callers invoke.
- **Imported by:** Any module.
- **Required:** Yes for **leaf modules** (the common case). Not present in **container modules** (which contain only `README.md` + `modules/`, unless the parent owns the entity it is named after; see [`promotion-criteria.md`](promotion-criteria.md#parent-level-publicservices-when-sub-modules-exist)) or **contract modules** (which contain only `README.md` + `public/contracts/`). See the three module shapes in [`README.md`](README.md#module-shapes).

## Published — under `public/`, importable from any module

Only things on the public surface are importable from outside the module. Placing a class here is the explicit act of publication: it becomes part of the module's contract.

### `public/data/`

- **Purpose:** Published data classes (DTOs) — the module's contract vocabulary.
- **Contents:** Immutable value objects representing requests, responses, configuration, or domain values that outside callers consume or construct.
- **Imported by:** Any module.
- **When to add:** When another module genuinely needs one of this module's data classes. Moving a class from internal `data/` to `public/data/` is the moment a shape becomes contract — treat it as a reviewed decision.
- **Structure — three homogeneous buckets** (applies to the internal `data/` directory too; keep it from becoming a flat mix of domain values, payloads and views):

  | Bucket | Holds | Suffix |
  |---|---|---|
  | root | **Domain data classes** — the entity data classes used by services and logic (each a Config or a Record; see [`config-and-record`](../config-and-record/README.md)). | `*Data` |
  | `data/payloads/` | **Action payloads** — the input an action accepts, owned by the action (the service method that performs it), not by the entry point that happens to receive it. A form, an API call and an assistant tool performing the same action send the same payload, and the entry point passes it on unchanged (see [`acting-on-behalf`](../acting-on-behalf/README.md)). Published when the action is. | `*ActionPayloadData` |
  | `data/views/` | **Views** — what a [data view](../data-view/README.md) returns: one presentation-agnostic shape per view (the list, the overview, a section), named for what the view is, not where it is shown. Published when the data view is. | `*ViewData` |

  The placement rule, in one line: *an action's input → `data/payloads/`; a data view's output → `data/views/`; a pure domain value → the root — each under `public/data/` if published, `data/` if internal.* Entry points own no data classes: they pass payloads to actions and present views. A suffix signals the layer without reading the path; the suffixes above are the neutral illustration and your stack's framework examples spells them (`*Data` / `*ActionPayloadData` / `*ViewData` in one stack, `*Dto` / `*RequestDto` / `*ViewDto` in another). Don't over-structure a module with three data classes — promote to the sub-buckets when the flat directory starts mixing the kinds.

### `public/enums/`

- **Purpose:** Published enum types.
- **Contents:** Enum declarations that outside callers reference (often as properties of published data classes).
- **Imported by:** Any module.
- **When to add:** When an enum is part of the published contract (e.g. referenced by a `public/data/` class or accepted by a public service).

### `public/events/`

- **Purpose:** Events fired by this module's services and listened to by other modules.
- **Contents:** Event classes (typically value objects with the data describing what happened).
- **Imported by:** Any module — outsiders' listeners reference these to react to them. Only this module's own services *fire* them.
- **When to add:** When another module listens to the module's events.
- **Note:** This is asymmetric — events are produced internally but consumed externally. The published class is the value type that travels; firing the event still goes through `public/services/` (entry points don't fire events directly). An event only this module listens to stays internal (`events/`).

### `public/exceptions/`

- **Purpose:** Exceptions thrown by the module's public surface.
- **Contents:** Custom exception classes.
- **Imported by:** Any module — outsiders catch these.
- **When to add:** When the module throws domain-specific exceptions that callers may want to catch.

### `public/contracts/`

- **Purpose:** Interfaces (occasionally abstract classes) for a shared abstraction or a family's contract.
- **Contents:** Interfaces. Concrete implementations live elsewhere — in `public/services/`, in a family's member modules, or in independent modules that implement the contract.
- **Imported by:** Any module.
- **When to add:** When at least one of these is true: (a) ≥2 implementations exist today, (b) the module is a **family module** — the contract every member implements lives in the family module's `public/contracts/` (see [`README.md`](README.md#families--for-kinds-of-the-same-thing)), or (c) the module IS a **contract module** — its entire purpose is to publish a shared abstraction that independent modules implement. Adding a contract for a service with one implementation in a leaf module is shallow ceremony — don't.

## Internal — only the module imports from these

Outside callers may not import directly. Routing here goes through the module's public surface. The value-kind directories (`data/`, `enums/`, `events/`, `exceptions/`) may also exist at the module root as **internal** counterparts of their published siblings — same content kinds, module-private.

### `services/` (without `public/`)

- **Purpose:** Internal services — sub-services, helpers, the implementation behind `public/services/`.
- **Contents:** `*Service` classes used only by the same module's own code.
- **Imported by:** Only this module.
- **When to add:** When `public/services/` accumulates internal helpers that bloat its public surface. Promote helpers here when they are no longer something outsiders should call.

### `models/`

- **Purpose:** Persistence entities owned by this module (ORM models, table mappings, aggregates).
- **Contents:** Entity / model classes.
- **Imported by:** Only this module. Other modules read or write through `public/services/`.
- **When to add:** When the module has persisted tables/collections.
- **Note:** Cross-module ORM relationships are hard to avoid in many stacks. When the relationship target is in another module, treat it as a published reference — keep the surface minimal and resist exposing model methods that mutate state. See [`detachable-domain`](../detachable-domain/README.md) for the full rule.

### `entrypoints/`

- **Purpose:** The places the outside world enters this module: HTTP handlers/controllers, request validation, middleware, CLI commands, queued jobs, event listeners, RPC/tool endpoints.
- **Contents:** Thin adapters. Bindings usually split this role into several directories (`http/`, `cli/`, `jobs/`, `listeners/`).
- **Imported by:** Only this module. Routing/registration tables reference them by fully-qualified name; that is the router's job, and route tables live outside the module.
- **When to add:** When the module exposes an endpoint, command, job, or reacts to an event.
- **Notes:**
  - Entry points are thin — they delegate every mutation to `public/services/`.
  - A module may *define* middleware (request guards) here, when it owns what the middleware checks (how a request proves who is calling, for example). It never *applies* it: only the route files' group barrels attach middleware to routes, so every route's protection can be read in the routes tree, and no module can widen or narrow a group on its own. See [URL paths are a tree](../url-paths-are-a-tree/README.md).
  - Outside callers triggering async work go through `public/services/`, which dispatches the job internally.
  - Listeners live in the *consumer* module (the one that reacts), never the producer.

## Decomposition directories

### `modules/`

- **Purpose:** The one place for a module's children. Nothing else at a module's root is a child: the root holds only `README.md`, the wiring file and the reserved role directories on this page.
- **Contents:** Child module directories, each following the same template recursively. A child is either a **sub-module**, a slice of the domain that owns a record or a rule (never a page, screen, view, list or query of it), or a **family module**, named after a family in the singular, whose own `modules/` holds the family's members.
- **Imported by:** Outside callers may import a child's public surface directly — sub-modules are public peers by default.
- **When to add:** When a piece of the module has enough internal complexity to justify hiding behind its own interface, or when a family gets its second member. See [`promotion-criteria.md`](promotion-criteria.md).

### A family module (`modules/{Family}/`)

- **Purpose:** The home of a family: the kinds of one thing that are chosen between.
- **Contents:** The contract every member implements (`public/contracts/`), the code that works on any member (`public/services/`, internal `services/`, shared data and enums), the family's table in its `README.md`, and the members, each a module under its `modules/`. It contains nothing that names a member.
- **Imported by:** Outside callers import its public surface like any module's. Members import it freely.
- **When to add:** When the second member exists and the family has a clean name. See [`promotion-criteria.md`](promotion-criteria.md#family--kinds-of-the-same-thing) and [`framework-and-implementation`](../framework-and-implementation/README.md) for what may live in the family module rather than in a member.

> **Changed 11 November 2026.** The `framework/` directory is removed from this reference. Shared code of a family now lives in the family module, a normal module under `modules/`, and the members are modules under it. A module's root therefore holds only reserved directories, and the tree shows what is structure and what is a child.

### `working-agreements/`

- **Purpose:** The module's working agreements: what an agent may decide alone in this module and what it must run by a person (see [Working Agreements](../../shared/working-agreements/README.md)). They live inside the module because they are knowledge about this part of the code, and move and are deleted with it.
- **Contents:** One markdown file per agreement, each opening with its own *Read when* line and, for a module, listing the concrete checks to run before changing the module.
- **Listed in:** the module's own `README.md`, with a read-when line for each agreement **inside the module and inside every nested sub-module**, so reading one module's README shows every agreement underneath it. The same agreement is also listed in the repository's root `working-agreements/README.md`, and in the README of every module above it.
- **When to add:** When the agreement governs this module and nothing outside it. One that governs two sibling modules lives in their nearest common parent, never in both; one that governs no particular part lives in the repository's root `working-agreements/`. See [where an agreement lives](../../shared/working-agreements/README.md#where-an-agreement-lives).

## Wiring

### The module's wiring file (a DI registration, module descriptor, provider, …)

- **Purpose:** Module-level wiring that the stack cannot infer on its own — interface→implementation bindings, singletons with construction logic, observer/hook registration, manual event wiring.
- **Required:** No. **Default: no wiring file.** Most stacks resolve constructor dependencies, discover listeners, and register routes without a per-module file; a module that is just services, models, and entry points using constructor injection needs nothing.
- **When to add:** On the *first real* need — a family member that must make itself known to its family's registry; a singleton that needs setup beyond `new Foo(dep)`; observers or hooks the stack doesn't auto-discover. If none apply: no wiring file.
- **Where it lives:** At the module root, beside `README.md`. For sub-modules, at the sub-module's root. In a family, a member's wiring (where the stack needs any) makes that member known to the family, and the family module's wiring names no member: nothing above a member knows it exists. Which member is used at run time is chosen from configuration by the family's own service, among whatever members made themselves known. A member is then added or removed without touching the family, and a test can register a fake member. Two alternatives are ruled out: a list of members in the wiring one level above them (adding a member becomes a change in two places), and finding members by scanning paths (code tied to the file layout).
- **Anti-patterns:**
  - **Empty wiring files.** A registration with nothing to register is dead weight — delete it.
  - **One mega-registration.** Stuffing every module's bindings into the application's root wiring couples bootstrap to module internals. If a module needs bindings, give it its own file.
  - **Wiring as a router.** Routes belong in the route tables.
  - **Cross-module bindings.** A module's wiring binds only its own classes. If module A's wiring binds module B's classes, that is a leak — refactor.
- **Stack specifics** (what the file is called, how it is registered): see your [framework examples](examples/).

## Forbidden anywhere in the source tree

### `helpers/`, `util/`, `common/`, `shared/`, `misc/`

- **Why forbidden:** Junk drawer names. Code lands here because nobody could decide where it belongs — and once one class lands, more follow. Projects with these directories reliably end up documenting them as the place where code goes when nothing else fits.
- **What to do instead:** Place each class in the module that actually owns the behaviour. If two modules share a primitive, decide which one *owns* it — usually one is the producer, one is the consumer, and the producer keeps it. If neither does, that is a signal you are missing a module.

## Imports at a glance

The single rule:

> **Outside callers may import a module's public surface. Nothing else.**

| Role / directory | Outsiders may import? |
|---|---|
| `public/**` (`services/`, `data/`, `enums/`, `events/`, `exceptions/`, `contracts/`) | ✅ (`public/events/`: reference in listeners — only the owning module fires them) |
| `services/` (internal) | ❌ |
| `data/`, `enums/`, `events/`, `exceptions/` (root-level, internal) | ❌ |
| `models/` | ❌ |
| `entrypoints/` (http, cli, jobs, listeners) | ❌ |
| wiring file | ❌ (the application bootstrap references it; nothing imports from it) |
| `modules/{Child}/` | Same rule, recursively. Sub-modules, family modules and a family's members are all modules — apply the table to each. |

## Where to go next

- [`public-surface.md`](public-surface.md) — deeper rationale for the public boundary and how to enforce it
- [`promotion-criteria.md`](promotion-criteria.md) — when optional directories earn their place
- [`decision-tree.md`](decision-tree.md) — "where does this class go?" flowchart
- [`examples/`](examples/) — real names and mechanisms per stack
