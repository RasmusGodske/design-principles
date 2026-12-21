---
type: lookup-reference
title: testing.path-mirrors-subject
description: What a mechanical check of the rule testing.path-mirrors-subject, and why it exists.
---

# testing.path-mirrors-subject

A test's path is derived mechanically from the path of the subject it covers.

## What it checks

For each test file outside the reserved branches, the source path it mirrors (after the casing and package-segment normalisations) exists.

## Why

Coverage becomes a directory listing, and a changed file maps to its tests with no human in the loop.

## Per stack

- [Laravel](./laravel.md)
