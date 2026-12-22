---
type: lookup-reference
title: testing.codebase-rules-own-branch
description: The question a reviewer asks about the rule testing.codebase-rules-own-branch, and why it exists.
---

# testing.codebase-rules-own-branch

A test that asserts a rule about the codebase lives in a conventions branch, one file per rule, named for the assertion.

## What it checks

A reviewer checks rule tests are grouped by the area they police, with one file per rule.

## Why

It turns "are we testing the right things?" from an opinion into a gate.
