---
description: Two new rules - saving something unchanged leaves what is stored as it was, and stored data moves to a new format in a migration only.
---

## What changed

A new section, "Saving without a change changes nothing", with two rules: `explicit-events.unchanged-save-changes-nothing` and `explicit-events.format-moved-by-migration`.

## Why

An editor that fills in defaults, reorders entries or rewrites an old format on save changes things nobody asked it to change. That is a side effect without an event that names it, which is what this principle is about.

## How to migrate

For each editor of stored settings, add a test that loads a stored value, saves it untouched and compares. Use real shapes from every format still in the store, with invented content. Where the test fails, make the save leave the value alone; move old formats in a migration. Then add a coverage file for each of the two keys.

## How to enforce

Both need a reviewer. The first is best held by the test above, one per editor.
