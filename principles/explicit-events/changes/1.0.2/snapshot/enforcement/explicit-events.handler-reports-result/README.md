---
type: lookup-reference
title: explicit-events.handler-reports-result
description: The question a reviewer asks about the rule explicit-events.handler-reports-result, and why it exists.
---

# explicit-events.handler-reports-result

A handler returns nothing, or a promise of short sentences saying what a person sees change.

## What it checks

A reviewer checks handler return values are absent or are short sentences such as "The order was saved.", not codes or classifications of writes.

## Why

Results are feedback for whoever triggered the event, so the one who triggered it can tell what happened.
