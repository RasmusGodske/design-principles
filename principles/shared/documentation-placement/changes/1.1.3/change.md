---
description: A number or list may stand in a document when a script checks it against the code, or when it records how things were on a given date.
bump: patch
---

## What changed

`documentation-placement.no-volatile-state` names two exceptions, and the page on growing a doc home explains them.

## Why

The rule exists because prose copies go stale. A number that a script keeps right cannot, and neither can a record with its date. Reviewers reported both all the same, and the noise hid the findings that mattered.

## How to migrate

Nothing has to change. A project that keeps numbers right with a script can stop excusing them.

## How to enforce

The review question of `documentation-placement.no-volatile-state` now asks whether a script would notice when the sentence becomes false.
