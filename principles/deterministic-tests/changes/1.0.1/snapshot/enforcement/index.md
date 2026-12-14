---
type: index
title: Deterministic Tests — enforcement
description: How each rule of Deterministic Tests can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Deterministic Tests — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `deterministic-tests.clock-is-fixed`: the base test case freezes time; a check bans direct system-clock reads.
- `deterministic-tests.randomness-is-seeded`: the base test case seeds the generator; a check bans unseedable random calls in tests and factories.
- `deterministic-tests.no-real-network`: the base test case turns stray requests into an exception.
- `deterministic-tests.controls-in-base-class`: an architecture check that every test case extends the base class that installs the controls.
- `deterministic-tests.same-result-twice`: run the suite twice with machine-readable output and diff per-test results.

## Needs review

- `deterministic-tests.state-is-reset`: ask what a test can leave in statics, singletons or registries, and where it is cleared.
- `deterministic-tests.order-independent`: ask whether the test was run alone and after its neighbour in a worker.
- `deterministic-tests.opt-out-states-input`: ask whether a test that needs a moment or a response says exactly which one.
- `deterministic-tests.assertion-inputs-set-explicitly`: ask whether the value being asserted on was chosen by the test or by a generator.
- `deterministic-tests.generated-variety-records-seed`: ask whether a failing exploratory test prints its seed.
- `deterministic-tests.code-under-test-not-faked`: ask whether the fake stands in for an input or for the thing being tested.

## Not worth enforcing

(none)
