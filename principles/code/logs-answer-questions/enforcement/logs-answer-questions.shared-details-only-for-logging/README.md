---
type: lookup-reference
title: logs-answer-questions.shared-details-only-for-logging
description: What a mechanical check of the rule logs-answer-questions.shared-details-only-for-logging looks at, and why it exists.
---

# logs-answer-questions.shared-details-only-for-logging

Code never reads the shared details set for logging to decide anything.

## What it checks

Every place that reads the shared log details. Only the code that writes log lines does.

## Why

They are labels: nobody checked them for a decision, and a hidden value that decides something cannot be seen in any call.
