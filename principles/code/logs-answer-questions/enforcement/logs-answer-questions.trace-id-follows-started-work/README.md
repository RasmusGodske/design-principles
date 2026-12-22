---
type: lookup-reference
title: logs-answer-questions.trace-id-follows-started-work
description: What a mechanical check of the rule logs-answer-questions.trace-id-follows-started-work looks at, and why it exists.
---

# logs-answer-questions.trace-id-follows-started-work

Work started by other work keeps the trace id of what started it.

## What it checks

Each way one piece of work starts another (a queued job, a job that starts more jobs): the started work has the same trace id.

## Why

The failure is often in the job and the cause in the request before it.
