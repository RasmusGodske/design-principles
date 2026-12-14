---
type: lookup-reference
title: Safe Deletion — enforcement
description: Every rule of safe deletion sorted by how it can be enforced: easy to check mechanically, needs review, or not worth enforcing.
---

# Safe Deletion — enforcement

These are suggestions, never implementations: the shape of a check, in a few lines, for a project to adapt. Nothing here is run for you.

## Easy to check mechanically

- `safe-deletion.refuse-while-in-use`: a test that creates a live dependent and expects the removal to be refused.
- `safe-deletion.archive-when-history-refers`: a test that creates history behind a thing and expects it to stay and be marked archived.
- `safe-deletion.archive-restorable`: a test that archives, then restores, and finds the thing back in lists.
- `safe-deletion.archive-records-actor-time-reason`: a schema and behavior test that the three facts are stored.
- `safe-deletion.soft-deleted-not-a-dependent`: a test that soft-deletes the dependent and expects the removal to go ahead.
- `safe-deletion.one-dependency-check`: no delete call sits outside the one removal service per kind of thing.

## Needs review

- `safe-deletion.refusal-names-dependents`: does the refusal message say what is in the way?
- `safe-deletion.decide-per-item`: the same kind of thing can end in any of the three answers depending on its situation.
- `safe-deletion.follow-copies`: ask the dependency question of the thing and of each version or snapshot of it.
- `safe-deletion.parts-judged-by-live-use`: parts inside a larger thing can go once nothing live uses them.
- `safe-deletion.never-offer-a-failing-action`: the screen offers only the answer that applies, with the reason for the other.
- `safe-deletion.soft-delete-hidden-from-users`: soft delete is an operator safety net, never a trash the product browses.

## Not worth enforcing

- `safe-deletion.hard-delete-outside-product`: a process and ownership question, not something the code can show.
