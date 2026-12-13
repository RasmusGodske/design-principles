---
type: lookup-reference
title: 'acting-on-behalf.existing-helpers-only-narrow: what it checks'
description: 'An on-behalf service owns its rule and uses an existing permission helper only as an added narrowing.'
---

# acting-on-behalf.existing-helpers-only-narrow

## What it checks

Where a helper and the on-behalf service disagree, does the on-behalf service state the stricter rule and still apply the helper, so each can only narrow the other?

## Why

The on-behalf service must own the rule, not inherit it silently from a helper elsewhere.
