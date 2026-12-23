---
type: lookup-reference
title: Code principles
description: 'The code family: principles for how software is shaped, with which lens applies when and how they relate.'
---

# Code principles

These principles are about **how software is shaped**: where a thing goes, who owns a piece of data, what may change it, what a test covers. They apply to any project that has code of its own. A project adopts this family by name (see the coverage format); a project that says nothing adopts it.

These are **lenses**, like all the principles here: ways of looking at a design or a diff, not procedures, and agnostic of any project and stack. Each principle has a directory beside this file with the full doc (`README.md`), deeper sub-docs, rules, enforcement suggestions and worked examples. Read this index, decide which lens applies, then read only that principle's `README.md`. [The map of all families](../README.md) says which family a principle belongs to and how to pick one for a new principle.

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
| **Versions Say What They Promise** | A version says what it promises and leads to the exact code: semantic for what others depend on, calendar for a deployed app, set by the pipeline, tagged, reported by the running app, only ever going up. | What a *version number* means, and how to find the code behind it | [versions-say-what-they-promise/](./versions-say-what-they-promise/README.md) |
| **Personal Data Has a Purpose** | Every piece of personal data is kept for a written reason and time, in a place a register in the repository names, checked against the database columns, with written deletion and export plans that cover every place and backups that are short-lived. | Whether *personal data* is known, justified, exportable and deletable | [personal-data-has-a-purpose/](./personal-data-has-a-purpose/README.md) |
| **Protected Sensitive Data** | If the database leaks, its sensitive values are useless: what is only compared is hashed, what must be read back is encrypted, every column records the decision, and the key is rotatable, kept away from the data and recoverable. | Whether a *sensitive value or secret in the database* is protected | [protected-sensitive-data/](./protected-sensitive-data/README.md) |
| **Logs Answer Questions** | A log line states a decision and its outcome, for a question somebody will ask; its level has one meaning, its kind has a declared name, and it always says which trace it belongs to, who acted and what started the work. | What is worth *logging*, and what every line carries | [logs-answer-questions/](./logs-answer-questions/README.md) |
| **Safe Maintenance Mode** | One switch stops everything that can write, a check says when it is quiet, and the database is the lock. | Whether the application can be made to *stand still* | [safe-maintenance-mode/](./safe-maintenance-mode/README.md) |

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
| Adding a delete/remove action, or choosing between archive and delete | Safe Deletion |
| Writing a migration that drops a column or table, deletes rows, or changes existing data | Retire, Don't Erase |
| Adding or moving a test, or choosing what a test targets | Testing, then Deep Modules → `testing.md` |
| Writing a test that touches time, generated data or another service — or chasing a test that fails "for no reason" | Deterministic Tests |
| Setting up a release, publishing a library, or chasing "which version is this?" in a bug report | Versions Say What They Promise |
| Adding a column, upload, log or outside service that may hold data about a person, or asked what is kept about someone | Personal Data Has a Purpose |
| Adding a column that holds a secret or something private about a person, or setting up, rotating or recovering an encryption key | Protected Sensitive Data |
| Adding or reviewing a log line, setting up logging, or reading a log that does not say what happened | Logs Answer Questions |
| Building or using a maintenance mode, adding a new way for the application to write, or preparing a restore or a move to another host | Safe Maintenance Mode |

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
- **Logs Answer Questions** is about *what can be found out afterwards*: which decisions leave a line, and what each line carries. It takes its actor from acting-on-behalf and never gives one back: what is set for the log decides nothing.
- **Safe Maintenance Mode** is about *whether the application can be made to stand still*: every way it writes stops at one switch, and the database refuses the rest. Retire-dont-erase keeps most mistakes from needing it; single-chokepoint keeps the list of ways to write short.

The code lenses share one tool — the data class as the medium across boundaries — which is why they look overlapping. The division: deep-modules shapes the surface, pure-core keeps a computation clean inside, detachable-domain decides what may cross the surface and who owns the model behind it, and config-and-record decides what identity the things crossing it carry.

## Changes

- 11 November 2026: deep-modules' variant layout (`framework/` plus one directory per variant at a module's root) is retired. Every child module lives under `modules/`; a family is a module named after the family, in the singular; a member is always a module, of the same shape as its siblings; a member lives where what it knows lives; depth is not a cost; a member brings everything it needs and nothing above it knows it exists. Reason: the old layout left members unmarked among reserved directories, gave a module two places for children and room for one family, and had no shape for small members.

## Stacks and framework examples

The vocabulary and the framework-example layout are the same for every family; they are explained in [the map](../README.md#stacks-and-framework-examples). Paths below a principle read `<family>/<principle>/examples/<stack>/`.
