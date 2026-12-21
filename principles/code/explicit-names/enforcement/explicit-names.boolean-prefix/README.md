---
type: lookup-reference
title: explicit-names.boolean-prefix
description: What the check looks at for the rule "A method or variable that answers true or false starts with is, has, may or can."
---

# explicit-names.boolean-prefix

> A method or variable that answers true or false starts with is, has, may or can.

## What it checks

A rule checks that methods returning a boolean, and variables of boolean type, start with is, has, may or can.

## Why

The prefix tells the reader at the call site that the result is a yes or no.
