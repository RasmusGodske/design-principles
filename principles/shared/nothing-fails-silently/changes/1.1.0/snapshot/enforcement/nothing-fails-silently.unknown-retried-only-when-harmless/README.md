---
type: lookup-reference
title: nothing-fails-silently.unknown-retried-only-when-harmless
description: The question a reviewer asks about the rule nothing-fails-silently.unknown-retried-only-when-harmless, and why it exists.
---

# nothing-fails-silently.unknown-retried-only-when-harmless

An operation whose outcome is unknown is tried again only if doing it twice does no harm.

## What it checks

For each automatic or scheduled retry: what happens if the first attempt did go through? Reading again is harmless; paying, sending or ordering again is not, unless the receiver recognises the repeat.

## Why

The retry is what turns one unanswered request into two payments.
