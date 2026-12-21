---
type: lookup-reference
title: explicit-events.convert-when-touched
description: The question a reviewer asks about the rule explicit-events.convert-when-touched, and why it exists.
---

# explicit-events.convert-when-touched

A file changed for another reason moves to the explicit form in the same change.

## What it checks

A reviewer checks files in the diff no longer contain request-in-watcher code or plain events on components that take an awaited handler, and that their baseline entries are gone.

## Why

Nobody converts a page for its own sake; conversion rides on changes that happen anyway.
