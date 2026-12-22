---
type: lookup-reference
title: nothing-fails-silently.real-errors-reach-tracker
description: The question a reviewer asks about the rule nothing-fails-silently.real-errors-reach-tracker, and why it exists.
---

# nothing-fails-silently.real-errors-reach-tracker

Every real error reaches an error tracker with enough context to understand it.

## What it checks

Raise a test error in each kind of entry point (a request, a worker, a command, a scheduled job): does it reach the tracker with its context?

## Why

An error that stays in a log is found by a user; one in the tracker is found by the team.
