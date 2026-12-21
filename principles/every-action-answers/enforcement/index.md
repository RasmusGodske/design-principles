---
type: index
title: Every Action Answers — enforcement
description: How each rule of Every Action Answers can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Every Action Answers — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `every-action-answers.shows-running`: a script finds the controls whose action waits on the server and fails where one does not use the shared busy state.

## Needs review

- `every-action-answers.shows-outcome`: a reviewer does each action, once as it should go and once with a forced failure, and checks what happened is visible where it was done.

## Not worth enforcing

(none)
