---
type: index
title: Declared and Reviewed — enforcement
description: How each rule of Declared and Reviewed can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing, with a word on keys that builds hold.
---

# Declared and Reviewed — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it.

Some of these checks need to see the running system, and some only the repository. Keep them apart. A check in a pull request that needs a key to the running system puts that key where every build runs. The guides say for each which kind it is.

## Easy to check mechanically

- `declared-and-reviewed.review-shows-the-effect`: the pull request carries what would change, worked out from the repository before and after.
- `declared-and-reviewed.hand-changes-are-put-back`: a described thing is changed on purpose, and must be back within minutes.
- `declared-and-reviewed.differences-are-told`: a change by hand, and one that cannot be put back, each lead to a message.
- `declared-and-reviewed.undescribed-things-are-found`: everything that runs, less what the process says it made.
- `declared-and-reviewed.others-only-read`: an attempt to change something with everyday access is refused.
- `declared-and-reviewed.one-process-writes`: who may change the running system, held against a list of one.
- `declared-and-reviewed.changes-are-reviewed-merges`: the rules of the main branch, read from the code host.
- `declared-and-reviewed.everything-is-described`: a rebuild from the repository in an empty place.

## Needs review

- `declared-and-reviewed.emergencies-are-written-back`: for each time emergency access was given, is the change in the repository?

## Not worth enforcing

(none)
