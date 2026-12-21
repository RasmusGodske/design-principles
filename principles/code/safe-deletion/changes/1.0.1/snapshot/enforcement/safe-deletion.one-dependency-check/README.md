---
type: lookup-reference
title: safe-deletion.one-dependency-check
description: What the check looks at for the rule "Every remove path asks the same shared dependency check."
---

# safe-deletion.one-dependency-check

> Every remove path asks the same shared dependency check.

## What it checks

A check that direct model deletions occur only inside the removal service, so every button, bulk action, import and cleanup job reaches the same dependency question.

## Why

A delete button that checks dependencies on its own will sooner or later disagree with the next one.
