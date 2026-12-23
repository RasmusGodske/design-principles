---
type: lookup-reference
title: Any Moment Can Be Restored — rules
description: Every rule of Any Moment Can Be Restored, each as one statement with its stable key.
---

# Any Moment Can Be Restored — rules

Whether these rules apply to an application, and how far back the window reaches, follows its written stakes: how long it may be down and how much it may lose. An application whose stakes allow losing everything marks them not-applicable, with the stakes as the reason.

## Rules

- `any-moment-can-be-restored.every-change-is-shipped-off-site`: Every change to the database is shipped off-site as it happens.
- `any-moment-can-be-restored.any-moment-in-the-window-can-be-restored`: Any moment in the written window can be restored, not only the last backup.
- `any-moment-can-be-restored.app-stands-still-first`: Before a restore, the app is put in safe maintenance mode.
- `any-moment-can-be-restored.built-next-to-the-damaged-one`: A restore builds a new database next to the damaged one, never on top of it.
- `any-moment-can-be-restored.restore-check-is-written-and-automatic`: The app has a written restore check that runs by itself.
- `any-moment-can-be-restored.check-confirms-the-moment`: The restore check confirms that the newest saved record is from just before the chosen moment.
- `any-moment-can-be-restored.check-confirms-the-row-counts`: The restore check confirms that each important table has about as many rows as expected.
- `any-moment-can-be-restored.check-signs-in`: The restore check confirms that a test sign-in works.
- `any-moment-can-be-restored.opens-only-when-the-check-passes`: The app opens again only when the whole restore check has passed.
- `any-moment-can-be-restored.sent-work-is-checked-afterwards`: After a restore, what the app sent to other systems after the restore point is checked by hand.
- `any-moment-can-be-restored.damaged-database-is-kept-for-days`: The damaged database is kept for some days after a restore.

## Retired

None yet.
