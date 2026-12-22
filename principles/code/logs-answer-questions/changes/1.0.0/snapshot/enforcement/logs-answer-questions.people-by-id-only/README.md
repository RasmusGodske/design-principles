---
type: lookup-reference
title: logs-answer-questions.people-by-id-only
description: The question a reviewer asks about the rule logs-answer-questions.people-by-id-only, and why it exists.
---

# logs-answer-questions.people-by-id-only

A person is referred to in a log by their id, never by name, email or other personal details.

## What it checks

The fields a log event declares, and what each new call puts in them. Free text from a person counts as a personal detail.

## Why

Logs are copied, searched and read by more people than the database, and a deletion rarely reaches them.
