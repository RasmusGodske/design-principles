---
type: lookup-reference
title: logs-answer-questions.only-unusual-items-get-a-line
description: The question a reviewer asks about the rule logs-answer-questions.only-unusual-items-get-a-line, and why it exists.
---

# logs-answer-questions.only-unusual-items-get-a-line

Within work over many items, only an unusual item gets a log line of its own.

## What it checks

For each log line inside a loop: is it written only for an item that failed, was skipped for an unexpected reason or was handled differently from the rest?

## Why

A line for every row makes the log grow with the data, and the one that matters is lost in it.
