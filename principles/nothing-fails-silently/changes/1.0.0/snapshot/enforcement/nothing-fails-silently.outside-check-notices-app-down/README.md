---
type: lookup-reference
title: nothing-fails-silently.outside-check-notices-app-down
description: What a mechanical check of the rule nothing-fails-silently.outside-check-notices-app-down, and why it exists.
---

# nothing-fails-silently.outside-check-notices-app-down

A check that runs outside the app notices when the whole app is down and alerts.

## What it checks

Does a monitor outside the app ask it on a schedule, and alert to a person after a few misses?

## Why

A dead app cannot report its own death.
