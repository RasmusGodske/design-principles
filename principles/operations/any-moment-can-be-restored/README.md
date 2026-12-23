---
type: concept-explainer
title: Any Moment Can Be Restored
description: How a database is brought back to just before it was damaged - every change shipped off-site as it happens, the app standing still, a new database built next to the damaged one, a written check that must pass before the app opens again, what was sent to other systems checked by hand, and the damaged database kept for some days. Open when setting up backups, when writing or using a restore, or when data has been damaged or deleted.
---

# Any Moment Can Be Restored

> **The database ships every change off-site as it happens, so any moment in the last few weeks can be restored, not just last night.**

Start with a story. At 14:32 a clean-up task in a library's system goes wrong and deletes half the loans. There is a backup, from three o'clock that morning. Restoring it brings the loans back, and takes away everything the library did that day. So somebody restores it on top of the damaged database, in a hurry, and finds out afterwards that the task had started deleting at 14:20, that forty new members had signed up since the morning, and that the only place that still knew them has just been written over.

Nothing in this was bad luck. What can be brought back, and what it costs, was decided long before 14:32.

## When it applies

**Whether this applies, and how far back it reaches, follows the app's known stakes:** how long it may be down and how much it may lose, answered in writing. A tool that may lose everything needs none of this, and says so. An application that people's money depends on needs all of it. "A few weeks" below is the usual answer, not a fixed one.

## The rules

### Long before

1. **The database ships every change off-site as it happens, so any moment in the last few weeks can be restored, not just last night.** Off-site means a place that survives the loss of the database, its servers and the account they are in.

### While restoring

2. **Before a restore, the app is put in safe maintenance mode, so nothing writes while the database is swapped.**
3. **A restore always builds a new database next to the damaged one, never on top of it.** The right moment is a guess at first. When it was the wrong one, the new database is thrown away and another moment is tried.
4. **The app has a written restore check, run automatically before it opens again. It confirms three things: the newest saved record is from just before the chosen moment, each important table has about as many rows as expected, and a test sign-in works. The app only opens when all three pass.**

### Afterwards

5. **After a restore, anything the app sent to other systems after the restore point is checked by hand, because the restored database has forgotten it.** A payment sent eight minutes after the restore point has been paid. The database would send it again.
6. **The damaged database is kept for some days after a restore, and only deleted once you're sure.** What was saved after the restore point can still be looked up there, and carried over by hand.

## An example

```
14:41  maintenance on --stop-now
14:42  restore library --to 14:19:30      → library-2, built next to library
14:58  restore check library-2
         newest record   14:19:28          ok
         loans           81,204 (81,190 yesterday)   ok
         members         12,077 (12,031 yesterday)   ok
         test sign-in                      ok
14:59  the app uses library-2, maintenance off
15:10  sent after 14:19: 3 payments, 12 letters → looked at one by one
 +7 d  library, the damaged one, is deleted
```

[With PostgreSQL on Kubernetes](examples/kubernetes/README.md): how the shipping and the restore are declared, and what went wrong when it was tried.

## Red flags

- One backup a night, and nobody has said that a day may be lost.
- Backups in the same account as the database.
- A restore script that starts by emptying the database.
- "The restore finished without errors" as the only proof that it worked.
- Nobody can say which payments, letters or messages left after a given minute.
- The damaged database deleted the same evening to save space.
- A way back that has never been tried.

## How it relates

- [Safe Maintenance Mode](../../code/safe-maintenance-mode/README.md) is the switch rule 2 turns on. For damage that must not grow, it is stopped at once and not drained.
- [Retire, Don't Erase](../../code/retire-dont-erase/README.md) keeps a way back inside the migration, so most mistakes never need a restore, which always costs what was saved since.
- [Personal Data Has a Purpose](../../code/personal-data-has-a-purpose/README.md) bounds how long backups are kept, and asks that people who were deleted stay deleted after a restore.
- [Nothing Fails Silently](../../shared/nothing-fails-silently/README.md): shipping that stops is found on the day it is needed, unless somebody is told on the day it stops.

## What this lens does not decide

- How long the app may be down and how much it may lose. Those are the stakes, and a person decides them.
- How often the way back is rehearsed. That it is rehearsed is not optional: a restore nobody has practised does not count. The enforcement page shows how a rehearsal proves the exact moment.
- Going back to an older version of the code. That is another way back, a quicker one, and loses no data.
- Copies that take over when a server dies. They repeat every mistake within the second, so they are not a way back in time.
