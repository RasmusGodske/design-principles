---
type: lookup-reference
title: testing.kind-by-runner
description: The question a reviewer asks about the rule testing.kind-by-runner, and why it exists.
---

# testing.kind-by-runner

A test that needs a different runner lives in its own kind branch at the top of the test tree.

## What it checks

A reviewer checks that tests driving a real interface, or only reading source, are in their own branch.

## Why

A different runner is a different kind of test; misplacing it takes the whole run down, not just one test.
