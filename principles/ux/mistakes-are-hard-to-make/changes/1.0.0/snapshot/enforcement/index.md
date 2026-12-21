---
type: index
title: Mistakes Are Hard to Make — enforcement
description: How each rule of Mistakes Are Hard to Make can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Mistakes Are Hard to Make — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `mistakes-are-hard-to-make.shows-expected`: the shared text field requires a hint or a placeholder, and a script fails any use without one.

## Needs review

- `mistakes-are-hard-to-make.constrained`: a reviewer looks at each text field and asks whether its answers come from a fixed set.
- `mistakes-are-hard-to-make.checked-before-sending`: a reviewer enters a badly formatted value and checks the screen says so before the server does, with the same rule.
- `mistakes-are-hard-to-make.forgiving`: a reviewer enters the obvious variations of a valid value and checks they are accepted.
- `mistakes-are-hard-to-make.friction-matches-damage`: a reviewer finds each action that destroys or changes data for good and checks its confirmation fits the damage and names the consequences.

## Not worth enforcing

(none)
