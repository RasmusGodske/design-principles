---
type: lookup-reference
title: logs-answer-questions.unhandled-logged-at-outermost-layer
description: What a mechanical check of the rule logs-answer-questions.unhandled-logged-at-outermost-layer looks at, and why it exists.
---

# logs-answer-questions.unhandled-logged-at-outermost-layer

A problem nothing handled is logged once, as an error, by the outermost layer.

## What it checks

For each kind of entry point (a request, a job, a command): let a problem escape and count the error lines. There is one.

## Why

None means the failure is lost; two means somebody below logged what they could not handle.
