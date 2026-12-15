---
type: lookup-reference
title: protected-sensitive-data.sensitive-column-names-its-protection
description: The question a reviewer asks about the rule protected-sensitive-data.sensitive-column-names-its-protection, and why it exists.
---

# protected-sensitive-data.sensitive-column-names-its-protection

A sensitive column says whether it is hashed or encrypted, or why it is neither.

## What it checks

The same test: a sensitive column with neither "hashed" nor "encrypted" nor a reason fails; where it says hashed or encrypted, the protection test above covers it.

## Why

"Not encrypted" is allowed, but only as a written decision, for example because the column is searched.

## A breach, and the known exceptions

A breach is a column the check cannot place, or an entry that no column matches. Allowed to pass: columns the framework creates for its own housekeeping, listed once in a section of their own so the decision is still written down.

## The baseline

The first run fails on every existing column. Write the existing failures into a baseline once; a new failure fails the build, and an entry left in the baseline after it is fixed fails too, so the list only shrinks.

## Proving the check works

Add a column to a throwaway migration without sorting it: the check must fail and name it. Sort it: the check must pass. Rename a sorted column in the migration but not in the register: the check must fail on the stale entry.
