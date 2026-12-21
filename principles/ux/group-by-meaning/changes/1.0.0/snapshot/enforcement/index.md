---
type: index
title: Group by Meaning — enforcement
description: How each rule of Group by Meaning can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Group by Meaning — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `group-by-meaning.shallow`: a script walks each page's tree of containers (sections, cards, panels) and fails where they nest more than two deep.

## Needs review

- `group-by-meaning.visible`: a reviewer looks at a picture of the page and checks that each group can be told apart at a glance, with more space between groups than inside them.
- `group-by-meaning.named`: a reviewer reads each section's name and checks that it says what the section holds, with no "and" and no catch-all.

## Not worth enforcing

(none)
