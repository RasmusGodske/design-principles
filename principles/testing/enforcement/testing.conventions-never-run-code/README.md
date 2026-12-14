---
type: lookup-reference
title: testing.conventions-never-run-code
description: What a mechanical check of the rule testing.conventions-never-run-code, and why it exists.
---

# testing.conventions-never-run-code

A test in the conventions branch reads source and never boots or executes the code it inspects.

## What it checks

No test under the conventions branch extends the application test case or touches the container.

## Why

It is the one guarantee of that branch: it is cheap to run on every edit.

## Per stack

- [Laravel](./laravel.md)
