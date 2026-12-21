---
type: lookup-reference
title: Design principles
description: 'The principles, which lens applies when, and how they relate.'
---

# Design Principles

**Purpose.** These principles make writing code mechanical: where a thing goes, what kind of entity to create, who owns a piece of data, where its test lives — each is a rule you look up, not a judgment call. That gives developers and coding agents one shared language for design and review, and it keeps a codebase easy to extend for far longer than agent defaults (nearest working shape, another helper, a second write path) would allow. Apply them as you plan, place, and review; when a rule and the code disagree, that is the moment to stop and think, not to work around it.

These are **lenses** — ways of looking at a design or a diff that sharpen the conversation. They describe shape and discipline, not procedure; they produce no artifacts; and they are project- and stack-agnostic. Each principle has a directory beside this file with the full doc (`README.md`), deeper sub-docs, and worked examples. Read this index, decide which lens applies, then read only that principle's `README.md`; go into its sub-docs only when the task needs the depth.

## The principles

| Principle | One-line | Governs | Doc |
|---|---|---|---|
| **Deep Modules** | Depth is leverage — hide a lot of behaviour behind a small interface, and give every module an explicit public surface. | Module *shape* and layout | [deep-modules/](./deep-modules/README.md) |
| **Pure Core, Persistent Shell** | Business logic transforms data into data; persistence is a caller decision at the edge. | A single *computation* | [pure-core-persistent-shell/](./pure-core-persistent-shell/README.md) |
| **Detachable Domain** | Each domain owns its entities and exposes them only through a data-shaped service; the model sits behind that interface and nothing outside touches it. | Dependency *topology* (ownership, boundaries) | [detachable-domain/](./detachable-domain/README.md) |
| **Config and Record** | Every entity is authored-and-portable (Config — keyed, no primary key on the value) or a context-bound row (Record — primary key inline as an opaque handle). | A data class's *identity* (and portability) | [config-and-record/](./config-and-record/README.md) |
| **Data Minimization** | Durable records hold references, not copies of personal data; keep only what the result depends on; privacy mechanisms fail closed. | What may *endure* (retention, copies, side-channels) | [data-minimization/](./data-minimization/README.md) |
| **Framework and Implementation** | The framework defines the shape of contracts and offers lockers for implementation data; implementations own all the semantics; found deliberately, then grow only on evidence. | The framework/implementation *boundary* (where behaviour lives) | [framework-and-implementation/](./framework-and-implementation/README.md) |
| **Single Chokepoint per Fact** | Each piece of stored data has exactly one place in the code that creates, changes, or deletes it; every button, job, and webhook calls that one place. | How many code paths may *change* a piece of data | [single-chokepoint-per-fact/](./single-chokepoint-per-fact/README.md) |
| **Acting on Behalf** | Every read and write an actor asks for goes through one thin on-behalf service that decides what this actor may see and do, over services that don't decide what the actor may do. | *Who* may see and do what, and where that is decided | [acting-on-behalf/](./acting-on-behalf/README.md) |
| **Data View** | Every view of the data (a list, an overview, a section) is produced by exactly one data view that composes on-behalf services' answers into one presentation-agnostic view shape; pages, API endpoints and assistant tools only present it. | *What a view contains*, and where that is decided | [data-view/](./data-view/README.md) |
| **Every Action Through a Service** | A module's services are the actions it exposes; every action goes through a service named after what it provides — entity services (query, creation, update, deletion), on-behalf services where an actor acts, and action services for the rest. | What a module *can do*, and where each action lives | [every-action-through-a-service/](./every-action-through-a-service/README.md) |
| **URL Paths Are a Tree** | URL paths are a tree of funnels: area, then access segment (each prefix one access level and one set of middleware, added once), then plural REST resources, nested only to list or create children. | How *paths* are designed, and where protection attaches | [url-paths-are-a-tree/](./url-paths-are-a-tree/README.md) |
| **Explicit Names** | A variable is named after its declared type, a method starts with its action, and length is never a reason to shorten a name, so one line read on its own says what happens. | What a variable, property or method is *called* | [explicit-names/](./explicit-names/README.md) |
| **Explicit Events** | A side effect (a request, a save, a navigation) follows an explicit event a person or an agent triggers, never a watcher; the handler can be awaited and says what it did. | What may *start* a side effect | [explicit-events/](./explicit-events/README.md) |
| **Concept Families** | Every new way of doing something starts a family or joins one; the family and each member are named, and written down together with what each solves that the others do not. | How alternative ways of doing a job are *grouped and named* | [concept-families/](./concept-families/README.md) |
| **Safe Deletion** | A user may delete something only when nothing depends on it: refuse while something live uses it, archive when only history refers to it, so the history keeps resolving. | Whether and how a thing may be *removed* | [safe-deletion/](./safe-deletion/README.md) |
| **Retire, Don't Erase** | Don't drop a column or table in a migration — retire it (rename it, keep the data). Back up existing values before a migration changes them. Always keep a way back. | Whether a migration can be *rolled back* with its data | [retire-dont-erase/](./retire-dont-erase/README.md) |
| **Testing** | Where a test lives says what it covers; what it costs to run is declared inside it — so one subject keeps one test file. | The test suite's *shape* | [testing/](./testing/README.md) |
| **Deterministic Tests** | A test gives the same answer every time it runs; every input it doesn't own — clock, randomness, network, shared state — is controlled by default in the base test case, and opting out is written down. | Whether a test's *answer* can be trusted | [deterministic-tests/](./deterministic-tests/README.md) |
| **Component Packages** | Visual components live in pure packages (a generic one and a domain one); a component is a folder whose index is its public surface and whose page describes it; whatever talks to the server stays in a thin connected layer. | Frontend component *placement and boundaries* | [component-packages/](./component-packages/README.md) |
| **Page Purpose** | Every page, screen and modal says who comes, the one job they come to do and their reasons in order; how easy each thing is to find and do follows that order, and what serves no reason is not there. | What a *page* is for, and what is prominent on it | [page-purpose/](./page-purpose/README.md) |
| **Group by Meaning** | What belongs together on a page is seen as one group at a glance, through space, a shared container or a heading; every section has a plain name that says what is in it; groups nest no more than two deep. | How what is on a *page* is held together and named | [group-by-meaning/](./group-by-meaning/README.md) |
| **Every State Is Designed** | Every page and shared component lists the states it can be in; empty views say why and what next, anything unavailable says why, errors say what did not happen and what to do, and pages hold with long values and many items. | The *unhappy path*: loading, empty, blocked, failed, crowded | [every-state-is-designed/](./every-state-is-designed/README.md) |
| **Every Action Answers** | While an action runs it shows it is running, and when it ends the person sees what happened, where they did it. | Feedback on what a person *does* | [every-action-answers/](./every-action-answers/README.md) |
| **Mistakes Are Hard to Make** | Fields show what is expected, offer choices where the answers are fixed, check before sending with the server's rules, and forgive the obvious; the effort to confirm an action grows with the damage it can do. | Preventing *errors* before they happen | [mistakes-are-hard-to-make/](./mistakes-are-hard-to-make/README.md) |
| **Same Thing, Same Way** | Pages are built from the shared components and a few shared layouts; anything new says which existing one came closest and why it was not enough; the same act has the same name, and a page's actions the same place, everywhere. | *Consistency* across pages | [same-thing-same-way/](./same-thing-same-way/README.md) |
| **Working Agreements** | Design principles are the contract for writing code; working agreements are the contract for collaboration: what an agent decides alone and what it runs by a person, kept next to the code they govern, each saying when to read it. | Who *decides* what, per repository and per part of the code | [working-agreements/](./working-agreements/README.md) |
| **Watched Dependencies** | Nothing you depend on goes unwatched: libraries, base images, pipeline steps and pinned tools are pinned exactly, updated by a bot on a schedule after a waiting period, scanned on every build and on a timer, excepted only with a reason and an end date, and recorded one by one. | Whether what you *depend on* is kept safe over time | [watched-dependencies/](./watched-dependencies/README.md) |
| **Versions Say What They Promise** | A version says what it promises and leads to the exact code: semantic for what others depend on, calendar for a deployed app, set by the pipeline, tagged, reported by the running app, only ever going up. | What a *version number* means, and how to find the code behind it | [versions-say-what-they-promise/](./versions-say-what-they-promise/README.md) |
| **Self-Describing Secrets** | Anyone who finds a secret or a setup value can understand it, find where it is used and replace it, without asking: one home chosen by the cost of losing it, a name that says what it is, notes on origin, use and rotation, a list in the repository without values, and a scanner that keeps secrets out of code and logs. | Whether a *secret or setup value* explains itself | [self-describing-secrets/](./self-describing-secrets/README.md) |
| **Nothing Fails Silently** | When something breaks in production you find out before a user tells you, with enough context to find the cause, and every alert is worth acting on: errors reach a tracker, new ones are announced once, normal outcomes are not errors, known errors carry a reason and an end date, an outside check notices a dead app, scheduled jobs are watched or decided. | Whether a *failure in production* reaches a person, and whether alerts stay worth reading | [nothing-fails-silently/](./nothing-fails-silently/README.md) |
| **Personal Data Has a Purpose** | Every piece of personal data is kept for a written reason and time, in a place a register in the repository names, checked against the database columns, with written deletion and export plans that cover every place and backups that are short-lived. | Whether *personal data* is known, justified, exportable and deletable | [personal-data-has-a-purpose/](./personal-data-has-a-purpose/README.md) |
| **Protected Sensitive Data** | If the database leaks, its sensitive values are useless: what is only compared is hashed, what must be read back is encrypted, every column records the decision, and the key is rotatable, kept away from the data and recoverable. | Whether a *sensitive value or secret in the database* is protected | [protected-sensitive-data/](./protected-sensitive-data/README.md) |
| **Documentation Placement** | Documentation lives at the altitude that matches it — code-describing docs beside the code, cross-cutting concepts centralized, a directory earning structure only as it grows. | Where documentation *lives* | [documentation-placement/](./documentation-placement/README.md) |
| **Discoverable Knowledge** | Knowledge no one can find might as well not exist — every document reachable from a known root and every reference self-describing. | The documentation *graph* | [discoverable-knowledge/](./discoverable-knowledge/README.md) |

## Which lens, when

| You are… | Reach for |
|---|---|
| Planning a feature or sprint that adds new public interface surface | Deep Modules (deletion test), then Detachable Domain |
| Creating a module / service / class, or asking "where does this go?" | Deep Modules → `decision-tree.md`, `directories.md` |
| Adding a new kind of something that has kinds (a provider, a format, an engine version), or laying out a module that has them | Concept Families for the name and the table, then Deep Modules → the family rules in its `README.md` |
| Writing a computation (pricing, validation, transformation) | Pure Core, Persistent Shell |
| Letting code in one domain reach another domain's data | Detachable Domain |
| Designing a data class, an id, a reference, an export/import | Config and Record |
| Storing, copying, logging, or exporting anything that touches a person | Data Minimization |
| Building a host-with-plugins shape (engines, integrations, exporters) | Framework and Implementation |
| Adding a second code path that writes the same data (job + button, webhook + poller) | Single Chokepoint per Fact |
| Deciding who may see a field or take an action, adding a second way into the same data (API, assistant), or deciding what gets audited | Acting on Behalf |
| Building or reviewing a page, endpoint or tool that shows data, or a request handler that gathers data from several services | Data View |
| Adding or naming a service, deciding what a handler, job or tool may call, or creating an entity's read and write code | Every Action Through a Service |
| Adding a route, a URL prefix or a middleware | URL Paths Are a Tree |
| Naming a variable, property or method, or reading a line that only made sense after opening another file | Explicit Names |
| Adding a new way to do something that can already be done (a second export, notification, page kind, variant), or listing several things that do the same job | Concept Families |
| Making a request or a save happen from a watcher, an observer or a model event | Explicit Events |
| Placing a frontend component, or deciding whether it may talk to the server | Component Packages |
| Building, changing or reviewing a page, a screen or a modal, or deciding what goes on it and how prominent | Page Purpose |
| Laying out a page, a screen or a modal: what goes together, what each section is called, how deep groups go | Group by Meaning |
| Building or reviewing a page or shared component beyond its tidy case: loading, empty, unavailable, failed, many items | Every State Is Designed |
| Wiring a button, form, switch or drag to something that takes time or can fail | Every Action Answers |
| Building a form or field, or an action that removes or changes data for good | Mistakes Are Hard to Make |
| Starting a new page, or adding a shared component or page layout | Same Thing, Same Way |
| Starting work in a repository, or about to decide something a person may need to decide | Working Agreements |
| Adding a delete/remove action, or choosing between archive and delete | Safe Deletion |
| Writing a migration that drops a column or table, deletes rows, or changes existing data | Retire, Don't Erase |
| Adding or moving a test, or choosing what a test targets | Testing, then Deep Modules → `testing.md` |
| Writing a test that touches time, generated data or another service — or chasing a test that fails "for no reason" | Deterministic Tests |
| Adding a dependency, a base image or a pipeline step, or setting up update and vulnerability tooling | Watched Dependencies |
| Setting up a release, publishing a library, or chasing "which version is this?" in a bug report | Versions Say What They Promise |
| Adding, naming, storing or rotating a secret or a setup value, or finding one nobody can explain | Self-Describing Secrets |
| Setting up error tracking, adding an alert or a scheduled job, or when alerts are being ignored | Nothing Fails Silently |
| Adding a column, upload, log or outside service that may hold data about a person, or asked what is kept about someone | Personal Data Has a Purpose |
| Adding a column that holds a secret or something private about a person, or setting up, rotating or recovering an encryption key | Protected Sensitive Data |
| Writing or relocating a doc | Documentation Placement, then Discoverable Knowledge |
| Reviewing a diff | Walk the table top to bottom; name the lenses that apply and one finding each |

A useful order when designing something new: *Is the module deep?* (shape) → *Who owns this entity, and does everything reach it through that owner's data interface?* (topology) → *Is the inner computation pure?* (function) → *Is each entity a Config or a Record, and is its identity modelled accordingly?* (identity).

## How they relate

They compose rather than compete — each makes a different claim:

- **Deep Modules** is about the *interface*: how much a caller gains per unit of surface they must learn. Orthogonal to the others — a module can be deep and still let the database leak into its callers.
- **Pure Core, Persistent Shell** is about a *computation's insides*: no writes, no hidden reads, runs twice cleanly. A property of one function.
- **Detachable Domain** is about *dependency topology*: where a model is allowed to live and who may touch it, so the rest of the system depends on small data-shaped service interfaces rather than on models. It *uses* pure-core for its inner computations but makes a distinct claim — a querying service is not pure, yet its data interface still detaches its callers.
- **Config and Record** is about *a data class's identity*: whether a thing is portable authored configuration or a context-bound row, and how each carries (or withholds) its primary key. Pure-core and detachable-domain both defer their identity/reference questions to it.
- **Data Minimization** is about *what may endure*: whether a durable record, secondary store, or committed artifact is allowed to keep a copy at all. It leans on config-and-record for the snapshot-vs-reference mechanics and bounds the persistence decisions pure-core pushes to the shell.
- **Framework and Implementation** is about *a behaviour's home* in a host-with-plugins topology: the shared framework holds only what is invariant across implementations; each implementation owns its semantics; capability waits inside one implementation until a second consumer justifies promotion. It applies deep-modules' earned-not-speculative economics to that specific boundary.
- **Single Chokepoint per Fact** is about *how data gets changed*: however many ways the same piece of data can be created, changed, or deleted, they all call one shared place — built with the *first* caller (in deliberate contrast to framework-and-implementation's wait-for-the-second-consumer, because the write code is being written today either way). It sharpens detachable-domain one step finer: that lens stops outsiders touching a domain's models; this one stops the domain itself from growing two definitions of the same thing.
- **Acting on Behalf** is about *who may see and do what*: every read and write an actor asks for passes one thin on-behalf service that checks the actor, passes their limits down, and delegates. It builds on detachable-domain (the base service behind it is the entity's owning service) and stands in front of single-chokepoint (the on-behalf service calls the one writer and never writes itself). Where single-chokepoint says reads need no chokepoint for consistency, this lens gives them one for disclosure.
- **Data View** is about *what a view contains*: one data view per view composes the on-behalf services' answers (embed, never edit) into one view shape that any presentation can show. It builds on acting-on-behalf, which decides what each actor may see; a data view never looks at the actor itself.
- **Every Action Through a Service** is about *what a module can do*: its services are its actions, each named after what it provides — entity services per action, on-behalf services where an actor acts, action services for everything else. It gives single-chokepoint's one writer its shape and acting-on-behalf's on-behalf services their names.
- **URL Paths Are a Tree** is about *how paths are designed*: areas and access segments first, each prefix one access level with its middleware set once, then plain REST resources. It is one-obvious-place for the URL tree, and it is where acting-on-behalf's actor is resolved, once.
- **Explicit Names** is about *what a line says on its own*: a variable is named after its declared type, a method after its action and what it acts on, so understanding one line needs no trip to another file. It complements deep-modules' naming page, which names the class itself; this lens names the variables, properties and methods that use it.
- **Explicit Events** is about *what starts a side effect*: a handler of a named event, never a watcher, so a person's gesture and an agent's play the same code and the one who triggered it can wait for what it did. It is single-chokepoint at the moment a side effect begins, and it is what keeps acting-on-behalf true for an agent in the browser.
- **Concept Families** is about *what the ways of doing a job are called, together*: every new way starts a family or joins one, and the family is written down with each member's name and what it solves that the others do not. It is explicit-names one level up (concepts, not identifiers), gives deep-modules' family module its name before there is a second member (in the file tree a family is a module, and each member a module under it), and keeps framework-and-implementation's rule that shared code waits for evidence: a family of one is a name and a table, not structure.
- **Safe Deletion** is about *removal*: whether a user may delete something, may only archive it, or is refused because something live uses it. It takes config-and-record's split as its vocabulary (records are the history it protects, frozen copies are how a configuration's past survives a change) and applies single-chokepoint to the question "may this go?" — one dependency check per entity, consulted by every remove path.
- **Retire, Don't Erase** is safe-deletion's counterpart for migrations: instead of dropping a column or table, retire it, and back up existing values before changing them, so a rollback brings the data back. Data-minimization bounds it: a backup keeps only what the rollback needs.
- **Testing** insists that where a test lives is derived from its subject, and that everything that *isn't* the subject — how expensive the test is to run — moves out of the path and into a declaration inside the test. It leans on deep-modules for *what* a test should target (a module's public promise, not its internals).
- **Deterministic Tests** is about *whether a test's answer can be trusted*: it may depend only on the code and on what the test sets up. It makes testing's move — the safe choice is the one you get by declaring nothing — for a test's inputs, borrows single-chokepoint's (each control lives once, in the base test case), and has least to police where pure-core has done its work, since a pure computation is deterministic by construction.
- **Component Packages** is deep-modules for the frontend: pure packages with an explicit public surface per component, and a thin connected layer for everything that talks to the server.
- **Page Purpose** is the first lens on what a person sees rather than how code is shaped: every page states who comes, the one job and the reasons in order, and that order decides what is easiest to find and do. Data-view decides where what a page shows is put together; this lens decides what it should show at all.
- **Group by Meaning** follows page-purpose: once the purpose has decided what is on a page and in what order, this lens decides how it is held together (by space, a container or a heading), what each section is called, and how deep groups may go.
- **Every State Is Designed** takes the page whose purpose and groups are settled and asks for the cases nobody tested: loading, the three kinds of empty, what may not be used and why, what failed, and too much data. It keeps its list of states beside the page's purpose, and leaves recording an unexpected failure to nothing-fails-silently.
- **Every Action Answers** is the moving counterpart of every-state-is-designed: states are what a page shows at rest, this is what it shows when a person does something, while it runs and when it ends. It uses the busy state and the error wording that every-state-is-designed defines.
- **Mistakes Are Hard to Make** comes before every-action-answers and every-state-is-designed: they say what a person sees after an action and when it fails; this lens makes the wrong value hard to enter and puts effort in front of what cannot be taken back. Safe-deletion decides how deletion works underneath.
- **Same Thing, Same Way** is what pages have in common: the other UX lenses shape one page, this one makes every page use the shared components and layouts. Component-packages decides where those components live and how a new one is proposed; this lens decides that pages use them.
- **Working Agreements** is about *who decides*, not how code is shaped: what an agent may decide alone and what it must run by a person. It borrows deep-modules' placement (an agreement lives in the deepest folder that contains all the code it governs) and discoverable-knowledge's rule that every link says when to open it. It is not a code-design lens: a principle says what good code looks like in any repository, an agreement says who decides in this one.
- **Documentation Placement** and **Discoverable Knowledge** are the documentation-side pair: the first decides where a doc lives, the second whether it can be found. They are to docs what deep-modules (shape) and detachable-domain (topology) are to source.

The code lenses share one tool — the data class as the medium across boundaries — which is why they look overlapping. The division: deep-modules shapes the surface, pure-core keeps a computation clean inside, detachable-domain decides what may cross the surface and who owns the model behind it, and config-and-record decides what identity the things crossing it carry.

## Stacks and framework examples

The principle docs use an illustrative, language-neutral vocabulary for a module's parts — `modules/{domain}/` with `public/` (the surface), `services/`, `models/`, `data/`, `enums/`, `entrypoints/{http,cli,jobs,listeners}/`, `modules/` (every child module: sub-modules, and family modules whose members are modules under them), and a wiring file. A module's root holds only these reserved directories. Real directory names, the wiring mechanism, and the tools differ per stack. That mapping is a **framework example**, and it lives beside the principle it shows, one directory per stack, the way documentation shows the same thing in several frameworks:

```
<principle>/examples/<stack>/README.md      e.g. deep-modules/examples/laravel/README.md
<principle>/enforcement/<rule-key>/<stack>.md   how to check one rule in that stack
```

Framework examples exist today for: **laravel** (`deep-modules`, `testing`, `retire-dont-erase`, `deterministic-tests`, `every-action-through-a-service`, `url-paths-are-a-tree`, `explicit-events`), **nestjs** (`deep-modules`, `testing`), **rust** and **fastapi** (`deep-modules`) and **vue** (`explicit-events`, `component-packages`).

How to use them:

1. Detect the stack from the repo (`composer.json` → laravel/php, `pyproject.toml` → python, `package.json` → node/typescript, `go.mod` → go, `Cargo.toml` → rust, …).
2. When you read a principle, check whether `<principle>/examples/<stack>/` exists. If it does, read it alongside the principle — it tells you the real names.
3. If it does not, apply the principle directly: use the language's native visibility mechanism for the public surface (package-private, `internal/`, `pub`, index re-exports, `__all__`), the stack's idiomatic wiring, and the test runner's tagging for cost tiers. At the end of the task, propose a new example directory for that stack in the same shape as the laravel one — but only from what you actually verified in that codebase; do not invent conventions.

## Changes

- 11 November 2026: deep-modules' variant layout (`framework/` plus one directory per variant at a module's root) is retired. Every child module lives under `modules/`; a family is a module named after the family, in the singular; a member is always a module, of the same shape as its siblings; a member lives where what it knows lives; depth is not a cost; a member brings everything it needs and nothing above it knows it exists. Reason: the old layout left members unmarked among reserved directories, gave a module two places for children and room for one family, and had no shape for small members.

## Rules for editing these docs

- Principles are stack- and project-agnostic. Nothing outside `examples/<stack>/` and `enforcement/` may name a language, framework, tool, company, or product. The repo's `check.sh` enforces this.
- Every stack-specific mechanic goes into the stack's `examples/<stack>/` or `enforcement/` folder, never inline.
- A new principle earns a place here when it is a **reusable lens** — a way of evaluating many designs, not a rule about one feature or framework. Keep examples generic, add a directory, and add a row to both tables above.
