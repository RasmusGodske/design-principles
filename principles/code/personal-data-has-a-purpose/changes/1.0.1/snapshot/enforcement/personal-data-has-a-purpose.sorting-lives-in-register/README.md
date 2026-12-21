---
type: lookup-reference
title: personal-data-has-a-purpose.sorting-lives-in-register
description: The question a reviewer asks about the rule personal-data-has-a-purpose.sorting-lives-in-register, and why it exists.
---

# personal-data-has-a-purpose.sorting-lives-in-register

The sorting of columns is kept in the register, not in comments on the database columns.

## What it checks

A reviewer looks for a sorting marker in a column comment or a migration; the test reads only the register.

## Why

Comments carry other notes, and a test parsing free comments for a keyword breaks silently.
