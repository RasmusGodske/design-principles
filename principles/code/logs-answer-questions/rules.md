---
type: lookup-reference
title: Logs Answer Questions — rules
description: Every rule of Logs Answer Questions, each as one statement with its stable key.
---

# Logs Answer Questions — rules

The rule that passwords, tokens and keys never go into a log has its key in [Self-Describing Secrets](../../shared/self-describing-secrets/rules.md), which every project follows; it is not given a second one here.

## Rules

- `logs-answer-questions.decision-and-outcome`: A log line says what was decided and what came of it, not that the code ran.
- `logs-answer-questions.question-known-first`: Before a log line is added, it is clear whose question it will answer later.
- `logs-answer-questions.one-meaning-per-level`: Each log level is used in its one meaning: error when someone has to act, warning for something unusual that was handled, info for a decision and its outcome, debug for development.
- `logs-answer-questions.debug-off-in-production`: Debug lines are off in production.
- `logs-answer-questions.problem-logged-by-its-handler`: A problem is logged once, by whoever handles it.
- `logs-answer-questions.unhandled-passed-on-unlogged`: Code that can't handle a problem passes it on without logging it.
- `logs-answer-questions.unhandled-logged-at-outermost-layer`: A problem nothing handled is logged once, as an error, by the outermost layer.
- `logs-answer-questions.one-line-for-many-items`: Work over many items writes one line when it is done, with how many were handled, how many were skipped and why, and how long it took.
- `logs-answer-questions.only-unusual-items-get-a-line`: Within work over many items, only an unusual item gets a log line of its own.
- `logs-answer-questions.every-line-has-a-log-event`: Every log line carries a stable name for its kind, its log event.
- `logs-answer-questions.details-in-fields`: The details of a log line are separate fields, not part of a sentence.
- `logs-answer-questions.declared-by-its-module`: Each module declares its log events in code.
- `logs-answer-questions.only-declared-log-events`: A log line can only use a declared log event.
- `logs-answer-questions.event-list-is-generated`: The list of all log events is generated from the code, never written by hand.
- `logs-answer-questions.trace-id-on-every-line`: Every log line carries the id of the trace it belongs to.
- `logs-answer-questions.trace-id-follows-started-work`: Work started by other work keeps the trace id of what started it.
- `logs-answer-questions.shared-details-set-once`: Shared details of log lines are set once, where the work starts, and added to every line automatically.
- `logs-answer-questions.shared-details-only-for-logging`: Code never reads the shared details set for logging to decide anything.
- `logs-answer-questions.actor-is-the-checked-one`: Where a person acts, the actor in the log is the one the code checked, including on whose behalf.
- `logs-answer-questions.system-names-what-started-it`: Where no person acts, a log line says it was the system and what started it.
- `logs-answer-questions.person-or-system-is-said`: Every log line says whether a person or the system acted.
- `logs-answer-questions.line-says-its-trigger`: Every log line says how the work arrived, its trigger.
- `logs-answer-questions.line-says-its-entry-point`: Every log line says which exact piece of code took the work in, its entry point.
- `logs-answer-questions.people-by-id-only`: A person is referred to in a log by their id, never by name, email or other personal details.
- `logs-answer-questions.needed-errors-alert`: An error that needs someone goes where it alerts someone.
- `logs-answer-questions.the-rest-stays-in-the-technical-log`: A log line that needs no one goes only to the technical log.
- `logs-answer-questions.never-shown-to-users`: A log line is never shown to the people using the app.

## Retired

None yet.
