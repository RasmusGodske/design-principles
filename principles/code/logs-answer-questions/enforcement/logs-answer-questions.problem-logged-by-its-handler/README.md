---
type: lookup-reference
title: logs-answer-questions.problem-logged-by-its-handler
description: The question a reviewer asks about the rule logs-answer-questions.problem-logged-by-its-handler, and why it exists.
---

# logs-answer-questions.problem-logged-by-its-handler

A problem is logged once, by whoever handles it.

## What it checks

For each new place that catches a problem and logs it: does it also handle it? Follow the problem upwards and count how many places log it.

## Why

One problem logged by three layers looks like three problems.
