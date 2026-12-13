---
type: lookup-reference
title: retire-dont-erase.drop-retired-separately
description: What the check looks at for the rule "A retired column or table is dropped only in a later migration of its own."
---

# retire-dont-erase.drop-retired-separately

> A retired column or table is dropped only in a later migration of its own.

## What it checks

A static check that no migration file contains both a rename to a retired name and a drop statement, and that every drop statement targets a retired name.

## Why

The way back stays open until you are sure nothing needs the data, and how long that takes is a decision of its own.
