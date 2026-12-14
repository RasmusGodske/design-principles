---
description: Another module's data in a test is built through that module's creation services or a fixture it offers, never through its factories; no exception for shared test-data builders.
bump: patch
---

## What changed

The rule about cross-module test reach now says what a test does instead of reaching in: it builds another module's data through that module's creation and update services, or through a fixture the module offers on its public surface (for example one that builds a lot of data at once). Factories belong to the module that owns the entity and only its own tests use them; the principle makes no exception for factories or other shared test-data builders. The page on test structure gives the reason, and the enforcement question asks the same.

The key is unchanged, and the old wording ("a module's tests build their data from the module's own fixtures, never from another module's") was the same rule said more shortly.

## Why

A shared factory writes the rows directly and bypasses the logic the services hold (validation, defaults, derived fields, events), so a test built on it can run against data the product could never have produced. Going through the creation and update services builds data the product could really hold, and tests those services as a side effect.

## How to migrate

Nothing for a repository that already follows the rule. A test that builds another module's data with that module's factory switches to the module's creation service or to a fixture the module offers; if the module offers neither, add one to its public surface, where the product can use it too. Update the coverage file's version once reviewed.

## How to enforce

A review question, as before: does this test import another module's factory, fixture or internals instead of building the data through what the module offers? A baseline listing the tests that still reach in lets existing code adopt the check, and it only shrinks.
