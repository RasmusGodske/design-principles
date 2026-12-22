---
type: lookup-reference
title: logs-answer-questions.one-meaning-per-level
description: The question a reviewer asks about the rule logs-answer-questions.one-meaning-per-level, and why it exists.
---

# logs-answer-questions.one-meaning-per-level

Each log level is used in its one meaning: error when someone has to act, warning for something unusual that was handled, info for a decision and its outcome, debug for development.

## What it checks

For each new or changed log line, hold its level against its content. Who acts on this error? Was this warning handled? Is this info a decision?

## Why

When a level means something else each time, nobody can filter on it or alert on it.
