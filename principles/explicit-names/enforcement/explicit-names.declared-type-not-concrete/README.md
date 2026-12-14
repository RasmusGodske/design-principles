---
type: lookup-reference
title: explicit-names.declared-type-not-concrete
description: The question a reviewer asks for the rule "A name follows the declared type, not a concrete kind the value happens to hold today."
---

# explicit-names.declared-type-not-concrete

> A name follows the declared type, not a concrete kind the value happens to hold today.

## What it checks

Does the name claim more than the declaration promises (a person's name on a parameter that may be a token or a job)?

## Why

A name that claims a concrete kind says something the code does not promise.
