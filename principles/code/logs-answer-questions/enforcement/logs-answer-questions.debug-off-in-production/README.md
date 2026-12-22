---
type: lookup-reference
title: logs-answer-questions.debug-off-in-production
description: What a mechanical check of the rule logs-answer-questions.debug-off-in-production looks at, and why it exists.
---

# logs-answer-questions.debug-off-in-production

Debug lines are off in production.

## What it checks

The lowest level that production writes, as its configuration sets it. It is above debug.

## Why

Debug lines are written for the person at the keyboard; in production they cost storage and hide the rest.
