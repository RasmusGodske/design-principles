---
type: lookup-reference
title: declared-and-reviewed.emergencies-are-written-back
description: The question a reviewer asks about the rule declared-and-reviewed.emergencies-are-written-back, and why it exists.
---

# declared-and-reviewed.emergencies-are-written-back

A change made by hand in an emergency is in the repository the same day.

## What it checks

Every time emergency access was given: is there a merged change from the same day, or a note that nothing was changed? And is the automatic process switched on again?

## Why

A repair that lives only on the server is undone by the process, or by the next rebuild.
