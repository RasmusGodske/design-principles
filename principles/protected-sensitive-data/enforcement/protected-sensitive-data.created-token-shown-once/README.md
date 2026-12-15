---
type: lookup-reference
title: protected-sensitive-data.created-token-shown-once
description: The question a reviewer asks about the rule protected-sensitive-data.created-token-shown-once, and why it exists.
---

# protected-sensitive-data.created-token-shown-once

A token that people create is shown once, and only its hash is kept.

## What it checks

A reviewer creates a token, reads the response once, then looks for any way to see it again.

## Why

A token that can be shown again is stored in a form that can be read.
