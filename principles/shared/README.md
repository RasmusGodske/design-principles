---
type: lookup-reference
title: Shared principles
description: 'The shared family: principles for any repository, whatever it holds, with which lens applies when and how they relate.'
---

# Shared principles

These principles apply to **any repository**, a deployment or documentation repository included: how secrets and dependencies are kept, how failures are noticed, how people and agents agree on who decides, and where documentation lives. Every project adopts this family, whichever others it adopts.

These are **lenses**, like all the principles here: ways of looking at a design or a diff, not procedures, and agnostic of any project and stack. Each principle has a directory beside this file with the full doc (`README.md`), deeper sub-docs, rules, enforcement suggestions and worked examples. Read this index, decide which lens applies, then read only that principle's `README.md`. [The map of all families](../README.md) says which family a principle belongs to and how to pick one for a new principle.

## The principles

| Principle | One-line | Governs | Doc |
|---|---|---|---|
| **Working Agreements** | Design principles are the contract for writing code; working agreements are the contract for collaboration: what an agent decides alone and what it runs by a person, kept next to the code they govern, each saying when to read it. | Who *decides* what, per repository and per part of the code | [working-agreements/](./working-agreements/README.md) |
| **Watched Dependencies** | Nothing you depend on goes unwatched: libraries, base images, pipeline steps and pinned tools are pinned exactly, updated by a bot on a schedule after a waiting period, scanned on every build and on a timer, excepted only with a reason and an end date, and recorded one by one. | Whether what you *depend on* is kept safe over time | [watched-dependencies/](./watched-dependencies/README.md) |
| **Self-Describing Secrets** | Anyone who finds a secret or a setup value can understand it, find where it is used and replace it, without asking: one home chosen by the cost of losing it, a name that says what it is, notes on origin, use and rotation, a list in the repository without values, and a scanner that keeps secrets out of code and logs. | Whether a *secret or setup value* explains itself | [self-describing-secrets/](./self-describing-secrets/README.md) |
| **Nothing Fails Silently** | When something breaks in production you find out before a user tells you, with enough context to find the cause, and every alert is worth acting on: errors reach a tracker, new ones are announced once, normal outcomes are not errors, known errors carry a reason and an end date, an outside check notices a dead app, scheduled jobs are watched or decided. | Whether a *failure in production* reaches a person, and whether alerts stay worth reading | [nothing-fails-silently/](./nothing-fails-silently/README.md) |
| **Documentation Placement** | Documentation lives at the altitude that matches it — code-describing docs beside the code, cross-cutting concepts centralized, a directory earning structure only as it grows. | Where documentation *lives* | [documentation-placement/](./documentation-placement/README.md) |
| **Discoverable Knowledge** | Knowledge no one can find might as well not exist — every document reachable from a known root and every reference self-describing. | The documentation *graph* | [discoverable-knowledge/](./discoverable-knowledge/README.md) |

## Which lens, when

| You are… | Reach for |
|---|---|
| Starting work in a repository, or about to decide something a person may need to decide | Working Agreements |
| Adding a dependency, a base image or a pipeline step, or setting up update and vulnerability tooling | Watched Dependencies |
| Adding, naming, storing or rotating a secret or a setup value, or finding one nobody can explain | Self-Describing Secrets |
| Setting up error tracking, adding an alert or a scheduled job, or when alerts are being ignored | Nothing Fails Silently |
| Writing or relocating a doc | Documentation Placement, then Discoverable Knowledge |

## How they relate

Each makes a different claim:

- **Working Agreements** is about *who decides*, not how code is shaped: what an agent may decide alone and what it must run by a person. It borrows deep-modules' placement (an agreement lives in the deepest folder that contains all the code it governs) and discoverable-knowledge's rule that every link says when to open it. It is not a code-design lens: a principle says what good code looks like in any repository, an agreement says who decides in this one.
- **Documentation Placement** and **Discoverable Knowledge** are the documentation-side pair: the first decides where a doc lives, the second whether it can be found. They are to docs what deep-modules (shape) and detachable-domain (topology) are to source.
- **Watched Dependencies** is about *what you depend on*: every library, image and pipeline step is pinned, updated on a schedule and scanned, so nothing you rely on is left unwatched. It is the dependency-side counterpart of nothing-fails-silently, which watches what you run.
- **Self-Describing Secrets** is about *what a person can find out about a secret or a setup value* without asking: where it lives, what it is for and how to replace it. It shares watched-dependencies' habit of recording each item one by one with a reason.
- **Nothing Fails Silently** is about *noticing*: an error reaches a tracker, an alert is worth acting on, and a dead application or job is noticed from outside. It is the lens the others lean on when something breaks.
