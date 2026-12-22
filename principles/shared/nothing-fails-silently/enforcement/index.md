---
type: index
title: Nothing Fails Silently — enforcement
description: How each rule of Nothing Fails Silently can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Nothing Fails Silently — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `nothing-fails-silently.known-error-has-reason-and-end-date`: a check over the list of known errors (or the tracker's ignore rules): each entry has a reason and a date in the future.
- `nothing-fails-silently.expired-known-error-alerts-again`: a scheduled step that fails, or deletes the ignore rule, for each known error whose end date has passed.
- `nothing-fails-silently.errors-findable-from-repository`: a check that the documentation index links either a page with each required heading, or a reference to the environment's documentation (and that a reference names a location, not an empty placeholder).
- `nothing-fails-silently.tracker-keys-are-listed`: the list check of the secrets principle, run over the names the error-tracking setup asks for.
- `nothing-fails-silently.errors-carry-version`: a test that raises a deliberate error with a fake tracker transport and checks the captured event has the version.
- `nothing-fails-silently.errors-carry-actor`: the same test, checking the actor field is present and is an id.
- `nothing-fails-silently.outside-check-alerts-when-app-down`: a check that the monitor's definition exists and points at the page named on the errors page.
- `nothing-fails-silently.scheduled-job-decided`: a check that lists the scheduled jobs from the schedule definitions and fails on one missing from the page.
- `nothing-fails-silently.missing-check-in-alerts`: a check that reads each watched job's monitor definition and fails when it has no alert, or when its window is shorter than the job's period or far longer than it.

## Needs review

- `nothing-fails-silently.watched-job-checks-in`: a reviewer reads each watched job for its check-in call at the end of every run.
- `nothing-fails-silently.real-errors-reach-tracker`: a reviewer reads where the tracker is installed and lists the entry points that bypass it; a test raises a deliberate error at each and looks for it in the tracker.
- `nothing-fails-silently.new-errors-announced-once`: a reviewer reads the alert rules in the tracker's settings and the page that says who receives them.
- `nothing-fails-silently.normal-outcome-is-not-an-error`: a reviewer reads the five most frequent error groups of the last month and asks of each whether it is a normal outcome in disguise.
- `nothing-fails-silently.errors-carry-no-personal-data`: a reviewer reads the scrubbing settings; a test sends fake personal data and fails if it appears in the captured event.
- `nothing-fails-silently.failure-never-reported-done`: ask of each call that can fail what the caller gets when it is refused or stops halfway.
- `nothing-fails-silently.success-never-reported-failed`: ask what the caller gets when the call succeeds and the step after it fails.
- `nothing-fails-silently.unknown-outcome-is-said`: ask whether a timeout or an unreadable answer is told apart from a refusal.
- `nothing-fails-silently.unknown-retried-only-when-harmless`: ask of each retry what happens if the first attempt did go through.

## Not worth enforcing

(none)
