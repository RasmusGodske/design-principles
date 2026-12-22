---
type: lookup-reference
title: logs-answer-questions.details-in-fields
description: What a mechanical check of the rule logs-answer-questions.details-in-fields looks at, and why it exists.
---

# logs-answer-questions.details-in-fields

The details of a log line are separate fields, not part of a sentence.

## What it checks

Every log call whose text is put together from values. The values belong in fields.

## Why

"All lines about loan 812" is a search on a field, and guesswork on a sentence.
