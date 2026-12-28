---
type: lookup-reference
title: known-stakes.compared-when-either-changes
description: What a mechanical check of the rule known-stakes.compared-when-either-changes looks at, and why it exists.
---

# known-stakes.compared-when-either-changes

The comparison runs when either file changes, the system's or the platform's.

## What it checks

Two trial changes, one that raises a system's demand and one that weakens the platform, are both stopped before they are merged.

## Why

Taking away a server breaks systems whose own files nobody touched.
