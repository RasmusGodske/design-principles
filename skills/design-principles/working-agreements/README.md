---
type: concept-explainer
title: Working Agreements
description: 'Why a repository writes down what an agent may decide alone and what it must run by a person, per repository and per part of the code, as short agreements kept next to the code they govern. Open when you start work in a repository, when a change could alter behaviour a person relies on, when you are about to decide something that may not be yours to decide, when you are reviewing a change, or when you want to add or change an agreement.'
---

# Working Agreements

> **Design principles are the contract for writing code. Working agreements are the contract for collaboration: what an agent may decide alone, and what it must run by a person.** They are written per repository and per part of the code, kept next to the code they govern, and each is read only when its part is touched.

Start with a story. An agent is asked to restyle a combobox. The new one looks right in the screenshot, and every test passes. What the agent did not say is that the old combobox had nested, grouped options, and the new one shows them as one flat list: the picture is the same, and a capability is gone. Nothing in the design principles forbids it, because it is not a question of how code should be shaped. It is a question of who may decide that a person loses grouping, and the answer lived only in someone's head. A working agreement is that answer, written where the agent and the reviewer will both find it.

Design principles transfer to any code base and say what good code looks like. A working agreement is particular to one repository, or to one part of it, and says **who decides what**: which changes an agent makes on its own, which ones it must raise, and the concrete checks to run before it touches a sensitive part.

## The rules

1. **An agreement lives next to the code it governs.** This is deep modules' idea applied to collaboration: the knowledge sits inside the part it is about, so it moves, shrinks and is deleted with that part. Where exactly is one rule, below.
2. **Each repository has a root `working-agreements/` directory** whose `index.md` links to every agreement in the repository: the root-level ones and the ones that live in modules. **How to ask a person** is not part of the principle, which stays tool-agnostic (not every project has the same tools): each repository's root agreements say how. **Asking does not mean stopping:** if the question does not block, the agent carries on with other work and comes back; whether it blocks is the agent's judgement.
3. **A module's own index (its `README.md`) lists every agreement inside it and inside its nested sub-modules**, so reading one module's index shows every agreement underneath it. Every agreement in a module is therefore listed twice or more: in the root index, and in the index of each module that contains it. This is [deep modules](../deep-modules/directories.md#working-agreements)' contract for a module's index, applied to agreements.
4. **Every link to an agreement says when to read it, and so when not to.** A reader never reads everything to be safe: the index tells them which agreements apply to the work in front of them.
5. **Each agreement opens with its own "Read when" line**, the same words in the file as in the link, so an agreement opened from a search or a diff explains itself.
6. **A module's agreement lists the concrete checks to run before changing that part**, not general advice: what to look at, where, and who to ask.
7. **Each rule in an agreement has one of two levels: "ask first"** (run it by the person before doing it) **or "say it in the pull request"** (allowed, but state it plainly so the reviewer and the owner see it). Not everything is a stop.
8. **Agents may write and propose agreements, but a pull request that adds or changes an agreement always waits for the owner's decision, and says so.** The agreements are the owner's; an agent never lets one take effect by itself.
9. **A lint check keeps this true:** every agreement file is in one of the two kinds of place, every one is linked from the root index and from the index of every module that contains it, and every link and every file carries its read-when.

## Where an agreement lives

One rule decides it, so no agent can place one wrongly: **an agreement lives in the deepest folder that contains all the code it governs.**

1. Name the code the agreement governs.
2. Find the deepest folder that contains all of it.
3. If that folder is a module, the agreement goes in that module's `working-agreements/` folder. If it is the whole repository, or no particular part, it goes in the root `working-agreements/` directory.
4. If it governs two sibling modules, it goes in their nearest common parent, **never duplicated**. (When that parent is not itself a module, the agreement is a root one, and its read-when names the two modules.)
5. Add it to the root index, and to the `README.md` of its module and of every module above it, wherever it lives.

Examples:

| Agreement | Governs | Lives in |
|---|---|---|
| Changing how prices are calculated: run it by the owner, check live usage first | the pricing module | that module's `working-agreements/` |
| Scope of changes: look changes are fine, an unrequested behaviour change is undone or raised | the whole code base | the root `working-agreements/` |
| Who approves and merges | the whole repository | the root `working-agreements/` |
| Naming a new invoice format, for two sibling modules `Invoice/Pdf` and `Invoice/Csv` | both | their parent `Invoice/` module's `working-agreements/`, once, not in each |

## Read next, by what you are doing

- [How working agreements work](./how-they-work.md): read it when you need the exact shape of an agreement or the index, or you are unsure what counts as one.
- [Creating and updating an agreement](./creating-and-updating.md): read it when you are adding, changing, moving or deleting an agreement, including when a review shows one is missing.
- [Working with agreements as a builder](./as-a-builder.md): read it when you are about to change code in a repository that has working agreements, before you start.
- [Reviewing against agreements](./as-a-reviewer.md): read it when you review a change, by an agent or a person.

## How it relates

- **Deep Modules** supplies the placement and the index: an agreement is part of the module it governs and follows its depth, and a module's README lists every agreement under it (see [its `working-agreements/` directory](../deep-modules/directories.md#working-agreements)).
- **Documentation Placement** and **Discoverable Knowledge** supply the shape: an agreement is documentation at the altitude of the code it governs, reachable from one root, every link saying when to open it.
- Later, not now: a repository with lower risk may keep fewer, looser agreements, and a shared base of agreements across repositories may follow. Nothing is built for either yet.
- It is not a design principle. A principle says what good code looks like in any repository; an agreement says who decides, in this one.
