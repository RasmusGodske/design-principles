---
type: lookup-reference
title: logs-answer-questions.person-or-system-is-said
description: What a mechanical check of the rule logs-answer-questions.person-or-system-is-said looks at, and why it exists.
---

# logs-answer-questions.person-or-system-is-said

Every log line says whether a person or the system acted.

## What it checks

Every line has the field that says which of the two it is. An empty one is a breach.

## Why

When "system" is written down, an empty field means that somebody forgot to set it; otherwise it can mean either.
