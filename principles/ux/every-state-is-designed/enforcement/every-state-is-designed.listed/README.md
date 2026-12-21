---
type: lookup-reference
title: every-state-is-designed.listed
description: What a mechanical check of the rule every-state-is-designed.listed looks at, and why it exists.
---

# every-state-is-designed.listed

Every page and every shared component lists the states it can be in, each one reachable on its own for review.

## What it checks

Find every page and every shared component. For each, read its list of states where the project keeps it (beside the page's purpose, or on the component's own page), and look for a story, fixture or gallery entry per listed state. A missing list, or a listed state with nothing that shows it, fails.

## Why

What is never seen is never designed. Making each state reachable on its own turns "did you think of it" into "show me", and gives the reviewer of the other rules something to look at.
