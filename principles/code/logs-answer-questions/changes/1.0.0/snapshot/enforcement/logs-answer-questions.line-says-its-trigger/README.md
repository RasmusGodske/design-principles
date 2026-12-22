---
type: lookup-reference
title: logs-answer-questions.line-says-its-trigger
description: What a mechanical check of the rule logs-answer-questions.line-says-its-trigger looks at, and why it exists.
---

# logs-answer-questions.line-says-its-trigger

Every log line says how the work arrived, its trigger.

## What it checks

Every line has a trigger from one short, fixed list: a web request, a queued job, a scheduled task, a command, an incoming webhook, a tool call.

## Why

The same work can be started by a click and by a schedule, and the first question is which it was.
