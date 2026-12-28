---
description: The check of the page also fails when the time between two tries is not a number, and the guide for keys that end says what the check is.
bump: patch
---

## What changed

The sketch of the check compared the days since the last try with a number of days, and passed when the page said something that is not a number. It fails now. The guide for keys that end shows the check itself, and says which of its two approaches was tried. No rule and no key changes.

## Why

A page that says "twice a year" was never found too old.

## How to migrate

Nothing. Whoever has copied the sketch turns the comparison round.

## How to enforce

The checks are the same.
