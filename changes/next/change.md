---
description: A rule may carry an "Applies when" line; the CLI prints it, and the writing guide and coverage format say how it is used.
bump: patch
---

## What changed

`rules.md` may hold an indented `Applies when: <condition>` line under a rule. The CLI reads it (`design-principles show`, for a rule or a whole principle). The writing guide says when to add one: only when an adopter hit the rule where it did not apply, never in a sweep. The coverage format says what a project does: it marks the rule `not-applicable`.

## Why

Some rules concern only projects of one kind, and an adopter should see that before deciding a status.

## How to migrate

Nothing.

## How to enforce

Nothing. The line is a hint; the CLI never skips a rule for you.
