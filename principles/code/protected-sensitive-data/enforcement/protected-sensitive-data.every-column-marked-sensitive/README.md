---
type: lookup-reference
title: protected-sensitive-data.every-column-marked-sensitive
description: The question a reviewer asks about the rule protected-sensitive-data.every-column-marked-sensitive, and why it exists.
---

# protected-sensitive-data.every-column-marked-sensitive

Every column is marked sensitive or not sensitive.

## What it checks

The column test shared with the personal data principle: every column of the real schema has the second answer, and a column without one fails, naming it.

## Why

A new column without the question asked is how clear text gets in.

## A breach, and the known exceptions

A breach is a column the check cannot place, or an entry that no column matches. Allowed to pass: columns the framework creates for its own housekeeping, listed once in a section of their own so the decision is still written down.

## The baseline

The first run fails on every existing column. Write the existing failures into a baseline once; a new failure fails the build, and an entry left in the baseline after it is fixed fails too, so the list only shrinks.

## Proving the check works

Add a column to a throwaway migration without sorting it: the check must fail and name it. Sort it: the check must pass. Rename a sorted column in the migration but not in the register: the check must fail on the stale entry.
