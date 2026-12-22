---
type: lookup-reference
title: data-minimization.failed-call-logs-only-the-error
description: The question a reviewer asks about the rule data-minimization.failed-call-logs-only-the-error, and why it exists.
---

# data-minimization.failed-call-logs-only-the-error

> A failed call to another system is logged with its error code and error message, without personal data, and not with everything the other system sent.

## What it checks

Read what is written when a call fails: is it the code and the message, or the whole body? Can the message itself repeat a name, a number or a token?

## Why

A log of whole answers is a second store of personal data and keys that nobody designed.
