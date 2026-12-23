---
description: A new principle and the first of the operations family, Any Moment Can Be Restored - every change shipped off-site, a new database built next to the damaged one, and a written check that must pass before the app opens again.
---

## What changed

A new principle, Any Moment Can Be Restored, the first in the operations family. The database ships every change off-site as it happens. A restore starts with the app standing still, builds a new database next to the damaged one, and ends with a written check of three things before the app opens. Afterwards, what was sent to other systems is checked by hand, and the damaged database is kept for some days. Whether it applies, and how far back it reaches, follows the app's written stakes. The enforcement page describes a rehearsal that proves the exact moment, and a page shows it with PostgreSQL on Kubernetes.

## Why

Most applications have a backup from last night, and nobody has restored it. What may be lost, where the restore goes and how one knows that it worked are then decided in the worst hour there is.

## How to migrate

Only a repository that adopts the operations family is asked anything.

1. Name `operations` in `families`, and add a coverage file for each rule (`design-principles coverage init`).
2. Write down how long the app may be down and how much it may lose. When it may lose everything, mark the rules not-applicable with that as the reason, and stop here.
3. Ship every change off-site, and be told when it stops.
4. Write the restore as one command that builds a new database, and the restore check it runs.
5. Rehearse it in a throwaway place, with the two markers, and put that on a schedule.

## How to enforce

One rehearsal proves most of the rules: `any-moment-can-be-restored.any-moment-in-the-window-can-be-restored` with the markers, and the rules about the check by doing it wrong on purpose. `any-moment-can-be-restored.every-change-is-shipped-off-site` needs an alert. `any-moment-can-be-restored.sent-work-is-checked-afterwards` needs review. The enforcement pages give the ideas; none is built yet.
