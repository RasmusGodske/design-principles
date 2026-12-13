---
type: lookup-reference
title: safe-deletion.parts-judged-by-live-use
description: The question a reviewer asks for the rule "A part reached only through a whole is judged by live use alone, because history refers to the whole."
---

# safe-deletion.parts-judged-by-live-use

> A part reached only through a whole is judged by live use alone, because history refers to the whole.

## What it checks

For a part (a price tier, a filter, a workflow step), is it removable once nothing live uses it, with the whole's frozen copies holding the history?

## Why

Archiving every part would fill the list with noise, and the copy already captured how the whole looked.
