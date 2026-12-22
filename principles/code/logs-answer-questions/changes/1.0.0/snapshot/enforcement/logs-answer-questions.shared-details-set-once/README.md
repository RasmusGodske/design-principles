---
type: lookup-reference
title: logs-answer-questions.shared-details-set-once
description: The question a reviewer asks about the rule logs-answer-questions.shared-details-set-once, and why it exists.
---

# logs-answer-questions.shared-details-set-once

Shared details of log lines are set once, where the work starts, and added to every line automatically.

## What it checks

For each kind of entry point: where are the shared details set? One place. A log call that passes the trace id, the actor or the account itself is a sign that they are not.

## Why

What every call has to remember, some call forgets.
