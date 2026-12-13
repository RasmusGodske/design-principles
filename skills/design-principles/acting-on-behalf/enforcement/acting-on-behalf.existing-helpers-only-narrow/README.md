---
type: lookup-reference
title: 'acting-on-behalf.existing-helpers-only-narrow: what it checks'
description: 'An on-behalf service that uses an existing permission helper owns the rule and applies the helper only in addition to it.'
---

# acting-on-behalf.existing-helpers-only-narrow

## What it checks

Where a helper and the on-behalf service disagree, does the on-behalf service state the stricter rule and still apply the helper, so each can only narrow the other?

## Why

The on-behalf service must own the rule, not inherit it silently from a helper elsewhere.
