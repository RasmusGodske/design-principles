---
type: lookup-reference
title: Deterministic Tests — rules
description: Every rule of Deterministic Tests, each as one statement with its stable key.
---

# Deterministic Tests — rules

## Rules
- `deterministic-tests.clock-is-fixed`: Every test starts at the same fixed moment unless it states another.
- `deterministic-tests.randomness-is-seeded`: Each test seeds its random generator from its own name.
- `deterministic-tests.no-real-network`: An outgoing request that no fake answers fails the test and names the URL.
- `deterministic-tests.controls-in-base-class`: The input controls are installed by the base test case, so no test has to remember them.
- `deterministic-tests.same-result-twice`: Running the suite twice gives every test the same result and the same assertion count.
- `deterministic-tests.state-is-reset`: State a test can leave behind in the process is reset after it.
- `deterministic-tests.order-independent`: A test gives the same answer alone and amid the whole suite.
- `deterministic-tests.opt-out-states-input`: A test about a controlled input states the input it needs instead of switching the default off.
- `deterministic-tests.assertion-inputs-set-explicitly`: Whatever an assertion depends on is set explicitly by the test, never left to generated data.
- `deterministic-tests.generated-variety-records-seed`: A test that explores many generated inputs records the seed it used so a failure can be replayed.
- `deterministic-tests.code-under-test-not-faked`: Controlling a test input never replaces the code under test with a stand-in that agrees with itself.

## Retired

None yet.
