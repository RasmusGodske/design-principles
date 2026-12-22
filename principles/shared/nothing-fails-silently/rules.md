---
type: lookup-reference
title: Nothing Fails Silently — rules
description: Every rule of Nothing Fails Silently, each as one statement with its stable key.
---

# Nothing Fails Silently — rules

## Rules

- `nothing-fails-silently.real-errors-reach-tracker`: Every real error reaches an error tracker with enough context to understand it.
- `nothing-fails-silently.new-errors-announced-once`: A new kind of error alerts the people who maintain the app once, before a user notices, not once per occurrence.
- `nothing-fails-silently.normal-outcome-is-not-an-error`: Something that is not a problem is handled by the code as a normal outcome and is not raised as an error.
- `nothing-fails-silently.known-error-has-reason-and-end-date`: A known error that cannot be fixed yet carries a reason and an end date.
- `nothing-fails-silently.expired-known-error-alerts-again`: A known error past its end date alerts again.
- `nothing-fails-silently.errors-findable-from-repository`: An agent reading the repository can find which tracker and project its errors go to, how to get access, where the outside check lives and who gets the alerts, written in the repository or by a reference to where the environment's documentation lives.
- `nothing-fails-silently.tracker-keys-are-listed`: The tracker's keys and ids are on the project's list of secrets and setup values.
  Applies when: the project keeps a list of its secrets and setup values.
- `nothing-fails-silently.errors-carry-version`: Every error carries the version that raised it.
- `nothing-fails-silently.errors-carry-actor`: Every error carries an id of who was acting.
- `nothing-fails-silently.errors-carry-no-personal-data`: No error carries personal or sensitive data.
- `nothing-fails-silently.outside-check-alerts-when-app-down`: A check that runs outside the app alerts when the whole app is down.
- `nothing-fails-silently.scheduled-job-decided`: Every scheduled job is either watched or marked as not worth watching, with the reason.
- `nothing-fails-silently.watched-job-checks-in`: A watched job checks in on every run.
- `nothing-fails-silently.missing-check-in-alerts`: A missing check-in alerts within a window a little longer than the job's period.
- `nothing-fails-silently.failure-never-reported-done`: What failed, was refused or was only partly done is never reported as done.
- `nothing-fails-silently.success-never-reported-failed`: What was done is never reported as failed.
- `nothing-fails-silently.unknown-outcome-is-said`: An outcome that cannot be known is reported as unknown.
- `nothing-fails-silently.unknown-retried-only-when-harmless`: An operation whose outcome is unknown is tried again only if doing it twice does no harm.

## Retired

None yet.
