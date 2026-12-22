---
type: lookup-reference
title: data-minimization.failed-call-logs-only-the-error
description: The question a reviewer asks about the rule data-minimization.failed-call-logs-only-the-error, and why it exists.
---

# data-minimization.failed-call-logs-only-the-error

> A failed call to another system is logged as its error code and error message, never as the whole answer.

## What it checks

Read what is written when a call fails: is it the code and the message, or the whole body?

## Why

A log of whole answers is a second store of personal data and keys that nobody designed.
