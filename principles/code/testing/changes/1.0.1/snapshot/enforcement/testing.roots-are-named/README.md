---
type: lookup-reference
title: testing.roots-are-named
description: What a mechanical check of the rule testing.roots-are-named, and why it exists.
---

# testing.roots-are-named

The first segment of a test path names a source root or a test kind, never an implied root.

## What it checks

Every top-level folder of the test tree is a declared source root or a declared kind.

## Why

An implied root makes a tooling test read as a test for the application directory of the same name.

## Per stack

- [Laravel](./laravel.md)
