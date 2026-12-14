---
type: lookup-reference
title: testing.runtime-guard
description: What a mechanical check of the rule testing.runtime-guard, and why it exists.
---

# testing.runtime-guard

Whatever a cheap tier may not touch fails at the moment it is touched, with a message naming the fix.

## What it checks

The base test case makes the forbidden resource throw on first use in an untagged test, and a self-test shows the message names the tag to add.

## Why

Static rules see imports, not a call reached through three layers; only a failure at the moment of use keeps the fast tier fast.

## Per stack

- [Laravel](./laravel.md)
