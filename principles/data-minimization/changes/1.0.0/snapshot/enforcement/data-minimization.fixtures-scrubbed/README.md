---
type: lookup-reference
title: data-minimization.fixtures-scrubbed
description: What the check looks at for the rule "A fixture recorded from a real system is scrubbed of personal data before it is committed."
---

# data-minimization.fixtures-scrubbed

> A fixture recorded from a real system is scrubbed of personal data before it is committed.

## What it checks

A check that scans fixture files for patterns such as email addresses, phone numbers and token-shaped strings, and fails on any match not on a reviewed allowlist.

## Why

Committed files are durable and shared, history included, so scrubbing has to be part of recording rather than an afterthought.
