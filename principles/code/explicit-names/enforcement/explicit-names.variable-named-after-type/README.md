---
type: lookup-reference
title: explicit-names.variable-named-after-type
description: What the check looks at for the rule "A variable or property is named after the type it is declared as."
---

# explicit-names.variable-named-after-type

> A variable or property is named after the type it is declared as.

## What it checks

A tool compares each variable, parameter and property name with its declared type and reports mismatches. Role-prefixed and interface-based names are false positives, so treat the output as candidates for review.

## Why

A reader should not need to open a constructor to know what a name stands for.
