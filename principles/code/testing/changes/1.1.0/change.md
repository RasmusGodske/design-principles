---
description: One new rule - a bug fix comes with a test that has been seen failing without the fix, or says why no test is possible.
---

## What changed

A new section, "A bug fix proves its test", and its rule `testing.repair-proven-by-its-test`.

## Why

The principle said where a test lives and what it costs, not that it works. A test added after a fix passes from the first run, whether or not it covers the bug.

## How to migrate

Nothing for old fixes. From now on, whoever fixes a bug takes the fix out once, sees the new test fail, and says so with the change. Add a coverage file for the new key.

## How to enforce

A reviewer asks for it. A project can go further with a script that takes the changed source files back to their earlier state and expects the new tests to fail.
