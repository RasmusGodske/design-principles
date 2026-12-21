---
type: lookup-reference
title: mistakes-are-hard-to-make.checked-before-sending
description: The questions a reviewer asks about the rule mistakes-are-hard-to-make.checked-before-sending, and why it exists.
---

# mistakes-are-hard-to-make.checked-before-sending

A value's format is checked on the screen before it is sent, against the same rules the server enforces.

## What it checks

A reviewer enters a badly formatted value in each field that has a format and asks: does the screen say so before anything is sent? Is the rule the same as the server's, kept in one place rather than written twice? A project that generates its screen checks from the server's rules can test that link once.

## Why

An error that arrives only from the server comes late and far from the field. A check written twice drifts, and the two sides start to disagree.
