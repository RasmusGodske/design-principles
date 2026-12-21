---
type: lookup-reference
title: group-by-meaning.shallow
description: What a mechanical check of the rule group-by-meaning.shallow looks at, and why it exists.
---

# group-by-meaning.shallow

Groups on a page nest no more than two levels deep.

## What it checks

Walk each page's tree and count how many containers that draw a group (a section with a heading, a card, a panel) sit inside one another. The page's own frame does not count. More than two fails.

## Why

Past two levels, readers lose track of which edge belongs to what. A third level is usually a sign that a section wants to be a page of its own.
