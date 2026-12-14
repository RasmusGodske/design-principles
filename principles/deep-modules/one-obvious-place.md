---
type: binding-rule
title: One Obvious Place
description: How to decide what is a top-level module, what nests inside another, and how to check that everything has exactly one obvious place in the tree.
---

# One Obvious Place

> **Every thing in the code has exactly one obvious place. Reading the tree from the top, each level names its parts well enough that you know which one to open, and only one fits. If the thing is not where it would live, it does not exist.**

## Why this exists

The tree is the first thing anyone reads, a person reviewing a change or an agent looking for code. It should work like the branches of a large company: the top level is the overview (identity, billing, messaging), and each level you open gives more detail (users, service accounts, tokens inside identity). You zoom in by name, never by searching.

The payoff is the **exclusion test**: when you ask "do we have X?", there is one folder where X would live. If it is not there, you can conclude it does not exist, without opening any code. A tree that fails this test makes every question a search, and every review a matter of opinion.

## The three tests

Apply them in order, and apply them again at every level: first to decide the top-level modules, then inside each module to decide its sub-modules.

1. **The deletion test.** If this feature were removed from the product, which folders would go with it? Everything that would always be deleted together is one module. Removing a messaging feature removes its server, its apps and its tools, so they are one module.
2. **The serving test.** Does this module exist only to serve another one? Then it nests inside that one, under its `modules/`, never beside it as a sibling. Message templates exist only for messaging, so they are a sub-module of messaging.
3. **The naming test.** Can someone who uses the product, not the code, name it? Identity, invoices and messaging pass. Technical plumbing (type generation, a network guard, test helpers) does not; it lives under the one `support` module, so it never poses as a domain ([support modules](support-modules.md), which has the litmus test for domain or support).

The deletion and serving tests decide the grouping; the naming test decides where it lives.

## Inside a module: role folders, no exceptions

Below the sub-modules, the role folders take over ([directories](directories.md)): every service in `services/`, every data class in `data/`, every entry point in `entrypoints/` and so on. A role folder exists as soon as it holds one file; there is never an "it's only one, so it can sit at the root". The rule must have no "unless", because an exception is a judgement someone has to make again, and the point is that placement is mechanical. Files in a role folder carry its suffix, one public type per file, named after the file.

## How to check it

- **Mechanically**: the module and role-folder checks enforce what can be enforced (role folders, suffixes, one type per file, imports only through `public/`).
- **By review**: for a new module or folder, ask the exclusion test. Name three questions someone would ask about this part of the product and check that each has exactly one folder that obviously answers it. If two folders could both hold something, or none obviously does, the grouping is wrong.

## See also

- [Decision tree](decision-tree.md), step 1, for placing one class once the modules are right.
- [Promotion criteria](promotion-criteria.md) for when a sub-module or family is earned.
- [Detachable domain](../detachable-domain/README.md) for the ownership test, which decides who owns a behaviour across modules.
