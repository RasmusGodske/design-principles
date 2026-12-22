---
type: lookup-reference
title: logs-answer-questions.only-declared-log-events
description: What a mechanical check of the rule logs-answer-questions.only-declared-log-events looks at, and why it exists.
---

# logs-answer-questions.only-declared-log-events

A log line can only use a declared log event.

## What it checks

Every name used in a log call is one that a module declares.

## Why

A name made up at the call is spelled differently at the next one.
