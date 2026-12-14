---
type: lookup-reference
title: deterministic-tests.state-is-reset
description: The question a reviewer asks about the rule deterministic-tests.state-is-reset, and why it exists.
---

# deterministic-tests.state-is-reset

State a test can leave behind in the process is reset after it.

## What it checks

A reviewer reads the base test case teardown and any static or singleton the code under test holds.

## Why

Which tests share a process changes from run to run in parallel, so leftover state turns into order-dependent failures.
