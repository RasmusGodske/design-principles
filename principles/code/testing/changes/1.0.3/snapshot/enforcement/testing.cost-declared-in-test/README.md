---
type: lookup-reference
title: testing.cost-declared-in-test
description: What a mechanical check of the rule testing.cost-declared-in-test, and why it exists.
---

# testing.cost-declared-in-test

A test's cost is declared inside the test, never encoded in its location.

## What it checks

No folder in the mirrored tree is named for a tier, and a test needing more than the cheapest tier carries a tag in its own body.

## Why

Location follows the subject and cost follows the test; encoding both in the path scatters a subject across trees and forces file moves for a one-line change.

## Per stack

- [Laravel](./laravel.md)
