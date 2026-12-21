---
description: Mistakes Are Hard to Make no longer suggests a script around a danger button; the confirmation ladder is checked by review only.
bump: patch
---

## What changed

"How it is checked" and the enforcement page of the confirmation ladder no longer suggest that a shared danger button declare its rung for a script to check. The ladder is a review: no script can reliably find every action that destroys something.

No rule, key or statement changes.

## Why

A check built around one button would only see the actions that already use it, and would read as a way to decide what is destructive. Deciding that, and whether the confirmation fits, is a judgement.

## How to migrate

Nothing.

## How to enforce

Review the confirmation ladder as before; drop any plan for a danger-button check made from the earlier text.
