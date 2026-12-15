---
type: lookup-reference
title: personal-data-has-a-purpose.every-column-sorted
description: The question a reviewer asks about the rule personal-data-has-a-purpose.every-column-sorted, and why it exists.
---

# personal-data-has-a-purpose.every-column-sorted

Every database column is sorted in the register as personal data, may contain personal data, or not personal data.

## What it checks

The column test: run every migration on an empty database, list every column, and fail on a column the register does not sort, naming it. The same pass sorts the columns for the sensitive/not question of the protected sensitive data principle.

## Why

A column nobody sorted is a decision nobody made.

## A breach, and the known exceptions

A breach is a column the check cannot place, or an entry that no column matches. Allowed to pass: columns the framework creates for its own housekeeping, listed once in a section of their own so the decision is still written down.

## The baseline

The first run fails on every existing column. Write the existing failures into a baseline once; a new failure fails the build, and an entry left in the baseline after it is fixed fails too, so the list only shrinks.

## Proving the check works

Add a column to a throwaway migration without sorting it: the check must fail and name it. Sort it: the check must pass. Rename a sorted column in the migration but not in the register: the check must fail on the stale entry.
