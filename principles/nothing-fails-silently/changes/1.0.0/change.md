---
description: A new principle: a failure in production reaches you before a user tells you, with context, and every alert is worth acting on; errors tracked, new ones announced once, known ones dated, an errors page, an outside check, scheduled jobs watched or decided.
---

## What changed

A new principle, Nothing Fails Silently, with fourteen rules. Every real error reaches a tracker with context, and a new kind of error is announced once. Something that is not a problem is a normal outcome, not an error; a known error that cannot be fixed yet has a reason and an end date, and alerts again past it. An agent reading the repository can find where errors go and how to look into them, written there or by a reference to where the environment's documentation lives, and the tracker's keys are on the list of secrets. Errors carry the version and an id of who was acting, never personal data. An outside check notices when the whole app is down. Every scheduled job is watched or marked not worth watching with the reason, a watched job checks in on every run, and a missing check-in alerts. General logging is left out on purpose. An errors guide covers the details.

## Why

A user who reports a failure first costs a week of damage; an alert channel full of non-problems costs the one alert that mattered. The two halves need each other.

## How to migrate

1. Add a coverage file for each of the fourteen rules (`design-principles coverage init`).
2. Write down, or point to where it is written: tracker and project, access, outside check, who is alerted, the known errors, and each scheduled job as watched or not with the reason.
3. Put the tracker at every entry point, with the version and actor id on each error and the scrubbing on.
4. Review the most frequent errors: turn normal outcomes into normal returns, and give each known error a reason and an end date.
5. Add the outside check, and a check-in to each watched job.

## How to enforce

Nine rules can be checked mechanically; five need review. The enforcement pages give the idea, none built yet.
