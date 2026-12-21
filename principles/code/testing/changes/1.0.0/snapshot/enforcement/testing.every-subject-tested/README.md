---
type: lookup-reference
title: testing.every-subject-tested
description: What a mechanical check of the rule testing.every-subject-tested, and why it exists.
---

# testing.every-subject-tested

Every subject, meaning every promise the code makes to outsiders, has a test file.

## What it checks

Each subject pinned to something visible (a route, a command, an export of a public surface) has a mirrored test file.

## Why

It turns "is every promise tested?" into a gate, without demanding a test for every file.

## Per stack

- [Laravel](./laravel.md)
