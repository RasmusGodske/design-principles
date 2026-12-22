---
type: index
title: Testing — enforcement
description: How each rule of Testing can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Testing — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `testing.path-mirrors-subject`: a script maps every test file back to an existing source file.
- `testing.every-subject-tested`: a script lists the subjects (routes, commands, published surface) and asserts a test file exists for each.
- `testing.roots-are-named`: a script lists the top-level test folders and compares them with an allowed set.
- `testing.cost-declared-in-test`: a script fails on folders named for cost (unit, integration, feature) in the mirrored tree.
- `testing.runtime-guard`: the base test case installs a guard that throws; a sample test proves it does.
- `testing.conventions-never-run-code`: an architecture check that the branch uses no application test case.
- `testing.legacy-only-shrinks`: a ratchet check compares the legacy file count with a recorded ceiling.

## Needs review

- `testing.repair-proven-by-its-test`: ask whether the test of a fix was seen failing without it; a script can take the fix out and run the new test.
- `testing.cheapest-by-default`: ask whether forgetting a tag makes a test fail or silently upgrades it.
- `testing.one-subject-one-file`: ask whether any subject has tests spread over several files or trees.
- `testing.initiating-subject`: ask which entry point a caller actually invokes in the flow the test exercises.
- `testing.kind-by-runner`: ask whether a test needing a browser or no application boot sits among the mirrored tests.
- `testing.kind-declares-tier-once`: ask whether every file in a uniform-cost branch repeats the same tag.
- `testing.scaffolding-owned`: ask who owns each fixture or builder and whether any sits at the root.
- `testing.codebase-rules-own-branch`: ask whether a test about the shape of the code is mixed into the mirrored tree.
- `testing.interface-derivation-recorded`: ask whether the branch README names its one derivation rule.

## Not worth enforcing

(none)
