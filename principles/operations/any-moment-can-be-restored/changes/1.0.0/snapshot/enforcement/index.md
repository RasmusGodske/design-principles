---
type: index
title: Any Moment Can Be Restored — enforcement
description: How each rule of Any Moment Can Be Restored can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing, with the rehearsal that proves the exact moment.
---

# Any Moment Can Be Restored — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it.

## The rehearsal is the test

One scheduled job proves most of the rules at once, in a throwaway place and never over what is in use:

1. Write a marker into the real database, into a small table that exists only for this. A minute later, write a second one.
2. Restore to the moment between them, from the off-site copy alone.
3. The first marker is there and the second is not: the restore landed exactly where it was asked to.
4. Run the restore check on the new database.
5. Write down how long it took, compare it with how long the app may be down, and delete everything.

Somebody is told only when a step fails or it took too long.

**Now and then, do it wrong on purpose:** restore to another hour, empty a table, give a wrong key. The restore check must fail. A check that has never failed has proved nothing.

## Easy to check mechanically

- `any-moment-can-be-restored.every-change-is-shipped-off-site`: an alert when the newest change off-site is older than the app may lose.
- `any-moment-can-be-restored.any-moment-in-the-window-can-be-restored`: the rehearsal with two markers, below.
- `any-moment-can-be-restored.app-stands-still-first`: the restore command refuses to swap while the app is not standing still.
- `any-moment-can-be-restored.built-next-to-the-damaged-one`: the restore command only creates databases under new names.
- `any-moment-can-be-restored.restore-check-is-written-and-automatic`: one command in the repository, run by the restore.
- `any-moment-can-be-restored.check-confirms-the-moment`: restored to the wrong hour on purpose, the check fails.
- `any-moment-can-be-restored.check-confirms-the-row-counts`: with an important table emptied on purpose, the check fails.
- `any-moment-can-be-restored.check-signs-in`: with a wrong key on purpose, the check fails.
- `any-moment-can-be-restored.opens-only-when-the-check-passes`: the step that opens the app needs the result of the check.
- `any-moment-can-be-restored.damaged-database-is-kept-for-days`: the restore command never deletes its source.

## Needs review

- `any-moment-can-be-restored.sent-work-is-checked-afterwards`: ask how the list of what left the app since a given minute is made, and whether it survives the restore; a script can then print it.

## Not worth enforcing

(none)
