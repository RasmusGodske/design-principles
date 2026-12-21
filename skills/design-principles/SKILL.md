---
name: design-principles
description: Design principles for maintainable, testable, decoupled code — deep modules, pure core / persistent shell, detachable domain, config vs record, single chokepoint per fact, acting on behalf, every action through a service, data view, URL paths as a tree, explicit names, explicit events, concept families, safe deletion, retire don't erase, data minimization, framework vs implementation, testing shape, deterministic tests, watched dependencies, versions say what they promise, self-describing secrets, nothing fails silently, component packages, page purpose, group by meaning, every state is designed, every action answers, mistakes are hard to make, same thing same way, working agreements, documentation placement and discoverability. Load BEFORE planning a feature, adding a module/service/class, deciding who may see or do something, writing a migration that drops or changes data, reviewing a diff, deciding where code, tests, or docs go, or building or reviewing a page, screen or modal. Any language or framework; framework examples live inside.
---

# Design Principles

The principles are in [`principles/`](../../principles/README.md), one folder per family (`code`, `ux`, `shared`, `operations`) and one folder per principle in it, each with the principle (`README.md`), its rules (`rules.md`), framework examples (`examples/<stack>/`) and enforcement guides (`enforcement/`). This file only says when to load them.

1. Read [`principles/README.md`](../../principles/README.md): the families. Open the index of the family that fits the task (`code`, `ux`, `shared`; a repository that adopts fewer families says so in its coverage folder), and read its table of principles and "Which lens, when". Decide which lens applies.
2. Read that principle's `README.md`, and go into its other pages only when the task needs the depth.
3. If the repository's stack has a folder under the principle's `examples/`, read it beside the principle; it tells you the real names.
4. Apply them as you plan, place and review. When a rule and the code disagree, stop and think; do not work around it.

The principles are stack- and project-agnostic lenses: they describe shape and discipline, not procedure.
