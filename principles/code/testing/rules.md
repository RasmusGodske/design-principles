---
type: lookup-reference
title: Testing — rules
description: Every rule of Testing, each as one statement with its stable key.
---

# Testing — rules

## Rules
- `testing.path-mirrors-subject`: A test's path is derived mechanically from the path of the subject it covers.
- `testing.every-subject-tested`: Every subject, meaning every promise the code makes to outsiders, has a test file.
- `testing.roots-are-named`: The first segment of a test path names a source root or a test kind, never an implied root.
- `testing.cost-declared-in-test`: A test's cost is declared inside the test, never encoded in its location.
- `testing.cheapest-by-default`: A test that declares no cost gets the cheapest tier and no more access than it declared.
- `testing.runtime-guard`: Whatever a cheap tier may not touch fails at the moment it is touched, with a message naming the fix.
- `testing.one-subject-one-file`: A subject's tests live in one test file, or in files that share the subject's name as a prefix.
- `testing.initiating-subject`: A test that covers several subjects is filed under the subject that initiates it.
- `testing.kind-by-runner`: A test that needs a different runner lives in its own kind branch at the top of the test tree.
- `testing.kind-declares-tier-once`: A kind whose cost is uniform declares its tier once at its branch, not in each file.
- `testing.scaffolding-owned`: Scaffolding lives in a reserved directory in the test subtree of the area that uses it.
- `testing.codebase-rules-own-branch`: A test that asserts a rule about the codebase lives in a conventions branch, one file per rule, named for the assertion.
- `testing.conventions-never-run-code`: A test in the conventions branch reads source and never boots or executes the code it inspects.
- `testing.interface-derivation-recorded`: The interface-test branch records in its own README which rule derives its paths.
- `testing.legacy-only-shrinks`: Tests not yet migrated sit in one legacy branch whose file count never rises.
- `testing.repair-proven-by-its-test`: A bug fix comes with a test that has been seen failing without the fix, or says why no test is possible.

## Retired

None yet.
