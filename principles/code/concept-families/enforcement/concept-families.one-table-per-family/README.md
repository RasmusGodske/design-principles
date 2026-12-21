---
type: lookup-reference
title: concept-families.one-table-per-family
description: What the check looks at for the rule "Each family has exactly one table, in the README of its home module or directory."
---

# concept-families.one-table-per-family

> Each family has exactly one table, in the README of its home module or directory.

## What it checks

A script reads a list of family directories and asserts each has a README.md containing one members table. It cannot judge whether the table is complete; that stays a review question.

## Why

Everything else links to the table, so it never has to be repeated and drifts.
