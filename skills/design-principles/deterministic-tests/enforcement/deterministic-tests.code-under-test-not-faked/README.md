---
type: lookup-reference
title: deterministic-tests.code-under-test-not-faked
description: The question a reviewer asks about the rule deterministic-tests.code-under-test-not-faked, and why it exists.
---

# deterministic-tests.code-under-test-not-faked

Controlling a test input never replaces the code under test with a stand-in that agrees with itself.

## What it checks

A reviewer checks fakes and frozen values stand in for the clock, data and network, not for the logic the test is about.

## Why

Fixing inputs makes a result trustworthy; faking the logic makes it meaningless.
