---
description: A rule that said two things is split; a new rule key.
---

## What changed

`every-action-through-a-service.on-behalf-combines-both-checks` now only says the interface reads the same combined check the on-behalf service makes; the order the service checks in is the new rule `every-action-through-a-service.on-behalf-returns-first-refusal`.

## Why

Reading the same check and checking in a fixed order are two questions.

## How to migrate

Add `design-principle-coverage/<principle>/<key>.md` (see the repository's docs) for `every-action-through-a-service.on-behalf-returns-first-refusal`.

## How to enforce

A reviewer checks the on-behalf service asks authorization first and the action's own check second.
