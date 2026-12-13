---
type: lookup-reference
title: Safe Deletion — rules
description: Every rule of safe deletion as one statement with its stable key, for projects that cover, check or review them one by one.
---

# Safe Deletion — rules

## Rules

- `safe-deletion.refuse-while-in-use`: A remove action is refused while anything live refers to the thing.
- `safe-deletion.refusal-names-dependents`: A refusal names what uses the thing, so the user can change those first.
- `safe-deletion.archive-when-history-refers`: A thing that only history refers to is archived, not deleted.
- `safe-deletion.decide-per-item`: The answer (refuse, archive or delete) is decided per item at the moment of removing, not once per kind of thing.
- `safe-deletion.follow-copies`: The history check covers every frozen copy of the thing as well as the thing itself.
- `safe-deletion.parts-judged-by-live-use`: A part reached only through a whole is judged by live use alone, because history refers to the whole.
- `safe-deletion.never-offer-a-failing-action`: The interface never offers a removal that will then fail.
- `safe-deletion.archive-restorable`: A user can restore an archived thing without asking support.
- `safe-deletion.archive-records-actor-time-reason`: Archiving records who archived the thing, when, and why.
- `safe-deletion.soft-deleted-not-a-dependent`: A soft-deleted thing is not counted as a dependent when deciding a removal.
- `safe-deletion.soft-delete-hidden-from-users`: Nothing in the product shows or relies on soft-deleted things.
- `safe-deletion.one-dependency-check`: Every remove path asks the same shared dependency check.
- `safe-deletion.hard-delete-outside-product`: Hard deletion runs as a deliberate operation outside the product.

## Retired

None yet.
