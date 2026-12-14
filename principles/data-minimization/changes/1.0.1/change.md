---
description: The example of a snapshotted value is an invoice total, not a domain-specific calculation.
bump: patch
---

## What changed

The example in the test for the exception now reads "An invoice total that used an exchange rate must snapshot the rate". No rule and no key changes.

## Why

An example should belong to no particular project's domain.

## How to migrate

Nothing.

## How to enforce

Nothing changes; the checks are the same.
