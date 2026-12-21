---
type: lookup-reference
title: protected-sensitive-data.shown-only-value-is-encrypted
description: The question a reviewer asks about the rule protected-sensitive-data.shown-only-value-is-encrypted, and why it exists.
---

# protected-sensitive-data.shown-only-value-is-encrypted

A sensitive value that is only ever shown back to people is stored encrypted.

## What it checks

The same test over each sensitive column marked encrypted, run from the column list.

## Why

A leaked dump must not show private notes in clear text.
