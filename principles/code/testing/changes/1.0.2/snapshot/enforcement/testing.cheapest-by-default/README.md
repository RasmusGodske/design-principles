---
type: lookup-reference
title: testing.cheapest-by-default
description: The question a reviewer asks about the rule testing.cheapest-by-default, and why it exists.
---

# testing.cheapest-by-default

A test that declares no cost gets the cheapest tier and no more access than it declared.

## What it checks

A reviewer reads the base test case and asks what an untagged test may touch.

## Why

If absence of a declaration is the safe case, forgetting becomes a loud failure instead of a silent upgrade.
