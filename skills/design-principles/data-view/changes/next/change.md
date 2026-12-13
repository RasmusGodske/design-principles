---
description: A rule that said two things is split; a new rule key.
---

## What changed

`data-view.sections-are-views` now only says each section is its own view with its own address; that looking at one section never fetches another section's data is the new rule `data-view.section-fetches-only-its-own`. The enforcement pages of `data-view.actor-facts-come-as-data` and `data-view.absent-is-not-rendered` restate the rules as they stand.

## Why

Having an address of its own and fetching only its own data are two checks.

## How to migrate

Add `design-principle-coverage/<principle>/<key>.md` (see the repository's docs) for `data-view.section-fetches-only-its-own`.

## How to enforce

A reviewer checks the request for one section reads only that section's view.
