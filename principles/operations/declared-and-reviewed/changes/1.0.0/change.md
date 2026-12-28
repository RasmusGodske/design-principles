---
description: A new principle in the operations family, Declared and Reviewed - what runs is what the repository says, one automatic process brings it into place, a change gets in only as a reviewed merge, and what differs is put back or found.
---

## What changed

A new principle, Declared and Reviewed, the fourth in the operations family. Everything that runs is described in a repository, one automatic process makes it true, and a change gets in only as a merge that somebody else has reviewed. People and agents can only read. A described thing that was changed by hand is put back, and a thing nobody described is found by a check of its own, since the process does not see it. What was done by hand in an emergency is written back the same day.

## Why

A change made by hand leaves no review and no record, and the running system slowly stops being what anybody can read. It is found on the day the system is built again. Many who already work this way believe that their process finds every difference. It finds only those in what it made itself.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Run the look for undescribed things once, before anything else. What it finds is described or removed, one by one.
3. Set the rules of the main branch, and take back the everyday access that can change things.
4. Show what a change leads to on every pull request.
5. Prepare the way for an emergency before it is needed, and tell somebody when the process has been switched off for a day.

## How to enforce

There are guides for `declared-and-reviewed.undescribed-things-are-found`, `declared-and-reviewed.hand-changes-are-put-back`, `declared-and-reviewed.differences-are-told` and `declared-and-reviewed.review-shows-the-effect`, each tried on a small cluster and seen failing. Start with the first. `declared-and-reviewed.emergencies-are-written-back` needs review. The other pages give the ideas only.
