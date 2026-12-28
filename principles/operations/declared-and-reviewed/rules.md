---
type: lookup-reference
title: Declared and Reviewed — rules
description: Every rule of Declared and Reviewed, each as one statement with its stable key.
---

# Declared and Reviewed — rules

Described means that a repository says how the thing should be, in a form that an automatic process can make true.

## Rules

- `declared-and-reviewed.everything-is-described`: Everything that runs is described in a repository.
- `declared-and-reviewed.one-process-writes`: Only one automatic process can write to the running system.
- `declared-and-reviewed.changes-are-reviewed-merges`: A change gets in only as a merge that somebody other than its author has reviewed.
- `declared-and-reviewed.review-shows-the-effect`: The review shows what a change does to the running system.
- `declared-and-reviewed.others-only-read`: People and agents have access that can only read the running system.
- `declared-and-reviewed.hand-changes-are-put-back`: A described thing that was changed by hand is put back.
- `declared-and-reviewed.undescribed-things-are-found`: A look on a schedule finds every running thing that nobody described.
- `declared-and-reviewed.differences-are-told`: Somebody is told of every difference between what is described and what runs.
- `declared-and-reviewed.emergencies-are-written-back`: A change made by hand in an emergency is in the repository the same day.

## Retired

None yet.
