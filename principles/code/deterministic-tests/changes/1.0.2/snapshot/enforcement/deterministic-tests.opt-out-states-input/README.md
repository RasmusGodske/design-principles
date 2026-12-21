---
type: lookup-reference
title: deterministic-tests.opt-out-states-input
description: The question a reviewer asks about the rule deterministic-tests.opt-out-states-input, and why it exists.
---

# deterministic-tests.opt-out-states-input

A test about a controlled input states the input it needs instead of switching the default off.

## What it checks

A reviewer checks time-sensitive or network-sensitive tests set the specific moment or fake answer.

## Why

A reader sees which moment or response the test is about; real time or a real network is then a written decision, not an accident.
