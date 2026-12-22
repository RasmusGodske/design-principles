---
type: lookup-reference
title: logs-answer-questions.declared-by-its-module
description: The question a reviewer asks about the rule logs-answer-questions.declared-by-its-module, and why it exists.
---

# logs-answer-questions.declared-by-its-module

Each module declares its log events in code.

## What it checks

Where is a new log event declared? In the module that makes the decision, together with the fields it carries, and not in one shared file for all.

## Why

Whoever knows what was decided knows which details matter; a shared file is owned by nobody.
