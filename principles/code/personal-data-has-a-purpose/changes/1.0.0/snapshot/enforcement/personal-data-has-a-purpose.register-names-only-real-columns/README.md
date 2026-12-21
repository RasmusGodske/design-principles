---
type: lookup-reference
title: personal-data-has-a-purpose.register-names-only-real-columns
description: The question a reviewer asks about the rule personal-data-has-a-purpose.register-names-only-real-columns, and why it exists.
---

# personal-data-has-a-purpose.register-names-only-real-columns

Everything the register names as a column exists in the database.

## What it checks

The other direction of the column test: every column the register names is found in the listed schema; a stale entry fails, naming it.

## Why

A register that describes columns that are gone cannot be trusted about the ones that are there.

## A breach, and the known exceptions

A breach is a column the check cannot place, or an entry that no column matches. Allowed to pass: columns the framework creates for its own housekeeping, listed once in a section of their own so the decision is still written down.

## The baseline

The first run fails on every existing column. Write the existing failures into a baseline once; a new failure fails the build, and an entry left in the baseline after it is fixed fails too, so the list only shrinks.

## Proving the check works

Add a column to a throwaway migration without sorting it: the check must fail and name it. Sort it: the check must pass. Rename a sorted column in the migration but not in the register: the check must fail on the stale entry.
