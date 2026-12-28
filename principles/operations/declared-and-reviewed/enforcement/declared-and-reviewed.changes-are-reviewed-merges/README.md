---
type: lookup-reference
title: declared-and-reviewed.changes-are-reviewed-merges
description: What a mechanical check of the rule declared-and-reviewed.changes-are-reviewed-merges looks at, and why it exists.
---

# declared-and-reviewed.changes-are-reviewed-merges

A change gets in only as a merge that somebody other than its author has reviewed.

## What it checks

The settings of the main branch: no direct push, an approval that is not the author's, and no way round for administrators. The settings are read from the code host, not from a document.

## Why

What is merged is what runs, so the right to merge is the right to change everything.
