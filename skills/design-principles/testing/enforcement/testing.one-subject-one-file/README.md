---
type: lookup-reference
title: testing.one-subject-one-file
description: The question a reviewer asks about the rule testing.one-subject-one-file, and why it exists.
---

# testing.one-subject-one-file

A subject's tests live in one test file, split only by behaviour and with the subject as the file-name prefix.

## What it checks

A reviewer checks that a subject has one test file, or sibling files sharing its prefix and split by behaviour.

## Why

Findable by looking: one subject, one place, never split by cost.
