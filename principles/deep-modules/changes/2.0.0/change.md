---
description: Another module's data in a test is built through that module's creation services or a fixture it offers, never through its factories; no exception for shared test-data builders.
bump: major
---

## What changed

The rule about cross-module test reach now says what a test does instead of reaching in: it builds another module's data through that module's creation and update services, or through a fixture the module offers on its public surface (for example one that builds a lot of data at once). Factories belong to the module that owns the entity and only its own tests use them; the principle makes no exception for factories or other shared test-data builders. The page on test structure gives the reason, and the enforcement question asks the same.

The key is unchanged, but the rule asks something new of the code. The old wording only stopped a test from using another module's fixtures, so a test of one module could still build another module's records with its own fixture or with that module's model builders, writing the rows directly. That is no longer allowed: the data has to come through the module's services, or a fixture the module offers.

## Why

A shared factory writes the rows directly and bypasses the logic the services hold (validation, defaults, derived fields, events), so a test built on it can run against data the product could never have produced. Going through the creation and update services builds data the product could really hold, and tests those services as a side effect.

## How to migrate

A test that builds another module's records with its own fixture, a model builder or that module's factory (anything that writes the rows directly) switches to the module's creation service or to a fixture the module offers; if the module offers neither, add one to its public surface, where the product can use it too. A repository that follows the rule already needs nothing. Update the coverage file's version once reviewed.

## How to enforce

A review question, as before: does this test import another module's factory, fixture or internals instead of building the data through what the module offers? A baseline listing the tests that still reach in lets existing code adopt the check, and it only shrinks.
