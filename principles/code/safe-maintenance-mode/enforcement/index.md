---
type: index
title: Safe Maintenance Mode — enforcement
description: How each rule of Safe Maintenance Mode can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Safe Maintenance Mode — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. The rules share one test: **turn the switch on, then try every way the application can write, and expect each one refused.** With the database as the lock, a kind of work somebody adds later fails that test without anyone listing it.

## Easy to check mechanically

- `safe-maintenance-mode.one-switch-stops-all-writing`: a test turns the switch on and tries a request, a job, a scheduled task and a message from outside; nothing in the database changes.
- `safe-maintenance-mode.switch-needs-no-restart`: the test turns it on while the processes run.
- `safe-maintenance-mode.drain-finishes-running-work`: a slow job is running; after draining, its result is there.
- `safe-maintenance-mode.stop-now-ends-running-work`: the same job, stopped now, writes nothing more.
- `safe-maintenance-mode.outside-is-told-to-try-again`: each address for messages from outside answers "try again later".
- `safe-maintenance-mode.a-check-says-quiet`: the check names the slow job while it runs, and says quiet afterwards.
- `safe-maintenance-mode.database-refuses-writes`: a write as the application's database user, past the switch, is refused.
- `safe-maintenance-mode.refused-write-is-an-error`: that refused write is reported where it alerts somebody.

## Needs review

(none)

## Not worth enforcing

(none)
