---
type: lookup-reference
title: Safe Maintenance Mode — rules
description: Every rule of Safe Maintenance Mode, each as one statement with its stable key.
---

# Safe Maintenance Mode — rules

## Rules

- `safe-maintenance-mode.one-switch-stops-all-writing`: One switch stops everything in the application that can write: requests that change data, background jobs and scheduled tasks.
- `safe-maintenance-mode.switch-needs-no-restart`: The switch takes effect without restarting anything.
- `safe-maintenance-mode.drain-finishes-running-work`: Turning the switch on by draining lets running work finish.
- `safe-maintenance-mode.stop-now-ends-running-work`: Turning the switch on by stopping now ends running work at once.
- `safe-maintenance-mode.outside-is-told-to-try-again`: While the switch is on, whatever arrives from outside is answered with "try again later".
- `safe-maintenance-mode.a-check-says-quiet`: A check says that everything is quiet, or names what is still busy.
- `safe-maintenance-mode.database-refuses-writes`: Once running work is done or ended, the database refuses writes from the application.
- `safe-maintenance-mode.refused-write-is-an-error`: A write the database refuses while the switch is on shows up as an error.

## Retired

None yet.
