---
type: index
title: Every State Is Designed — enforcement
description: How each rule of Every State Is Designed can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Every State Is Designed — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `every-state-is-designed.listed`: a script finds every page and shared component, reads its list of states, and fails where the list is missing or a listed state has no story or fixture that shows it.

## Needs review

- `every-state-is-designed.empty-explained`: a reviewer looks at each empty state and checks it says which kind of empty it is and what to do next.
- `every-state-is-designed.blocked-explained`: a reviewer looks at each state where something cannot be used and checks the reason is on the screen.
- `every-state-is-designed.errors-actionable`: a reviewer triggers or opens each error state and reads the message as someone who has never seen the code.
- `every-state-is-designed.holds-at-the-edges`: a reviewer looks at the page with very long values and very many items.

## Not worth enforcing

(none)
