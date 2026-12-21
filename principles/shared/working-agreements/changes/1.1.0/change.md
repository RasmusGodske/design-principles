---
description: One rule that said two things is split; a new rule key.
---

## What changed

`working-agreements.agreement-change-waits-for-owner` now only says the change waits for the owner's decision; saying so in the description is the new rule `working-agreements.agreement-change-says-so`.

## Why

Telling the owner and waiting for the owner are two checks.

## How to migrate

Add `design-principle-coverage/<principle>/<key>.md` (see the repository's docs) for `working-agreements.agreement-change-says-so`.

## How to enforce

A reviewer checks the description states the agreement change.
