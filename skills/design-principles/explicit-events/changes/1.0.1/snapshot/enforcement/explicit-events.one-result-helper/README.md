---
type: lookup-reference
title: explicit-events.one-result-helper
description: The question a reviewer asks about the rule explicit-events.one-result-helper, and why it exists.
---

# explicit-events.one-result-helper

How a request's answer becomes a handler's results lives in one helper, not in each handler.

## What it checks

A reviewer looks for the same mapping of responses to sentences repeated across handlers.

## Why

One helper keeps the wording and the failure reporting consistent and changeable in one place.
