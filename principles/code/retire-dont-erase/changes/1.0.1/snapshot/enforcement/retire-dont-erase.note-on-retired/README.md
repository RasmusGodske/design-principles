---
type: lookup-reference
title: retire-dont-erase.note-on-retired
description: What the check looks at for the rule "Every retired or backup table and column carries a comment saying which migration created it."
---

# retire-dont-erase.note-on-retired

> Every retired or backup table and column carries a comment saying which migration created it.

## What it checks

A test reads the schema and asserts every table or column with the retired or backup prefix has a non-empty comment.

## Why

Someone finding it a year later should understand it without asking anyone.
