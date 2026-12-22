---
type: lookup-reference
title: logs-answer-questions.trace-id-on-every-line
description: What a mechanical check of the rule logs-answer-questions.trace-id-on-every-line looks at, and why it exists.
---

# logs-answer-questions.trace-id-on-every-line

Every log line carries the id of the trace it belongs to.

## What it checks

For each kind of entry point, the lines it writes. Each has a trace id.

## Why

Lines from hundreds of requests are mixed in one log; the id is what puts one story together.
