---
type: lookup-reference
title: retire-dont-erase.retire-instead-of-drop
description: What the check looks at for the rule "A migration retires a column or table by renaming it with a retired prefix instead of dropping it."
---

# retire-dont-erase.retire-instead-of-drop

> A migration retires a column or table by renaming it with a retired prefix instead of dropping it.

## What it checks

A static check over migration files flags any drop of a column or table whose name does not already carry the retired prefix.

## Why

Dropping feels safe when nothing seems to read the column, until a forgotten report or job does, and then the data is gone.
