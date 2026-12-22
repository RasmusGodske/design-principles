---
type: lookup-reference
title: testing.repair-proven-by-its-test
description: The question a reviewer asks about the rule testing.repair-proven-by-its-test, and why it exists.
---

# testing.repair-proven-by-its-test

A bug fix comes with a test that has been seen failing without the fix, or says why no test is possible.

## What it checks

Does the fix bring a test, and does its description say that the test was seen failing with the fix taken out? If there is no test, is the reason there, and does it hold?

## Why

A test that would have passed before the fix guards nothing, and nobody can tell by reading it.
