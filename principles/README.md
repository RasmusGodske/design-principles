---
type: lookup-reference
title: Design principles
description: 'The families of principles, how to pick one for a new principle, and how to read them.'
---

# Design Principles

**Purpose.** These principles make writing code mechanical: where a thing goes, what kind of entity to create, who owns a piece of data, where its test lives — each is a rule you look up, not a judgment call. That gives developers and coding agents one shared language for design and review, and it keeps a codebase easy to extend for far longer than agent defaults (nearest working shape, another helper, a second write path) would allow. Apply them as you plan, place, and review; when a rule and the code disagree, that is the moment to stop and think, not to work around it.

These are **lenses** — ways of looking at a design or a diff that sharpen the conversation. They describe shape and discipline, not procedure; they produce no artifacts; and they are project- and stack-agnostic. Each principle has a directory with the full doc (`README.md`), deeper sub-docs, rules and worked examples.

## The families

The principles come in **families**, one folder each, side by side in one folder. A project adopts the families that apply to it, and every project gets `shared`. A key (`<principle>.<rule>`) names the principle only, so which family a principle sits in never shows in a key.

| Family | Covers | Index | Principles |
|---|---|---|---|
| **code** | How software is shaped: modules, data, identity, who may do what, tests, versions, personal data | [code/README.md](./code/README.md) | 24 |
| **ux** | What a person sees and does on a page: purpose, grouping, states, feedback, preventing mistakes, the frame around it, choices made once, consistency | [ux/README.md](./ux/README.md) | 8 |
| **operations** | How applications are run: how much is at stake, hosting, data and recovery, access, isolation | [operations/README.md](./operations/README.md) | 10 |
| **shared** | Any repository, whatever it holds: secrets, dependencies, noticing failures, working agreements, documentation | [shared/README.md](./shared/README.md) | 6 |

A repository that says nothing about families adopts `code`, `ux` and `shared`. How a repository says which families it adopts is in the coverage format (a document of the package).

## Picking the family of a new principle

Ask what the principle is *about*, and take the first that fits:

1. Does it hold for a repository of any kind, one with no application code in it (a deployment repository, a documentation repository)? It is **shared**.
2. Is it about how an application is hosted, run, recovered, reached or isolated? It is **operations**.
3. Is it about what a person sees and does at a screen? It is **ux**.
4. Otherwise it shapes the code of an application: it is **code**.

A principle that fits two is written for the one the first question names; the other family's principle can name it. Put it in the folder `principles/<family>/<principle>/`, add its row to that family's index (the table, "which lens, when" and "how they relate"), and the family's count here follows. A fifth family is a decision of the repository's owner, not of a change to one principle.

## Which lens, when

Open the index of the family that fits what you are doing; each has its own "which lens, when" table. Across families:

| You are… | Reach for |
|---|---|
| Planning or building anything that has code | [code](./code/README.md), and [shared](./shared/README.md) for secrets, dependencies, failures and documentation |
| Building or reviewing a page, a screen or a modal | [ux](./ux/README.md), then [code](./code/README.md) for where what it shows is put together |
| Setting up how an application is hosted, backed up or restored | [operations](./operations/README.md) |
| Starting work in a repository, or adding a secret, a dependency, an alert or a doc | [shared](./shared/README.md) |
| Reviewing a diff | Walk the tables of the adopted families top to bottom; name the lenses that apply and one finding each |

## How they relate

The families do not compete. `code` says how what a page shows is built; `ux` says how the page shows it; `shared` says how the repository around both is kept; `operations` says how the result is run. Where a principle leans on one in another family (every-state-is-designed leaves recording a failure to nothing-fails-silently; page-purpose leaves composing a view to data-view), it names it, and both are read.

## Stacks and framework examples

The principle docs use an illustrative, language-neutral vocabulary for a module's parts — `modules/{domain}/` with `public/` (the surface), `services/`, `models/`, `data/`, `enums/`, `entrypoints/{http,cli,jobs,listeners}/`, `modules/` (every child module: sub-modules, and family modules whose members are modules under them), and a wiring file. A module's root holds only these reserved directories. Real directory names, the wiring mechanism, and the tools differ per stack. That mapping is a **framework example**, and it lives beside the principle it shows, one directory per stack, the way documentation shows the same thing in several frameworks:

```
<family>/<principle>/examples/<stack>/README.md      e.g. code/deep-modules/examples/laravel/README.md
<family>/<principle>/enforcement/<rule-key>/<stack>.md   how to check one rule in that stack
```

Framework examples exist today for: **laravel** (`deep-modules`, `testing`, `retire-dont-erase`, `deterministic-tests`, `every-action-through-a-service`, `url-paths-are-a-tree`, `explicit-events`), **nestjs** (`deep-modules`, `testing`), **rust** and **fastapi** (`deep-modules`) and **vue** (`explicit-events`, `component-packages`, `shells-and-page-layouts`, `decide-once`).

How to use them:

1. Detect the stack from the repo (`composer.json` → laravel/php, `pyproject.toml` → python, `package.json` → node/typescript, `go.mod` → go, `Cargo.toml` → rust, …).
2. When you read a principle, check whether `<family>/<principle>/examples/<stack>/` exists. If it does, read it alongside the principle — it tells you the real names.
3. If it does not, apply the principle directly: use the language's native visibility mechanism for the public surface (package-private, `internal/`, `pub`, index re-exports, `__all__`), the stack's idiomatic wiring, and the test runner's tagging for cost tiers. At the end of the task, propose a new example directory for that stack in the same shape as the laravel one — but only from what you actually verified in that codebase; do not invent conventions.

## Rules for editing these docs

- Principles are stack- and project-agnostic. Nothing outside `examples/<stack>/` and `enforcement/` may name a language, framework, tool, company, or product. The repo's `check.sh` enforces this.
- Every stack-specific mechanic goes into the stack's `examples/<stack>/` or `enforcement/` folder, never inline.
- A new principle earns a place here when it is a **reusable lens** — a way of evaluating many designs, not a rule about one feature or framework. Keep examples generic, add a directory, and add a row to both tables above.
