---
type: index
title: Logs Answer Questions — enforcement
description: How each rule of Logs Answer Questions can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Logs Answer Questions — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below. Several of them share one test: run one of each kind of entry point with a captured log, and look at every line it wrote.

## Easy to check mechanically

- `logs-answer-questions.debug-off-in-production`: a test reads the production configuration and fails when its lowest level is debug.
- `logs-answer-questions.unhandled-passed-on-unlogged`: a lint fails a handler that both logs a problem and raises it again.
- `logs-answer-questions.unhandled-logged-at-outermost-layer`: a test lets a problem escape from each kind of entry point and expects exactly one error line.
- `logs-answer-questions.every-line-has-a-log-event`: a lint fails a log call whose first argument is free text.
- `logs-answer-questions.details-in-fields`: a lint fails a log call that builds its text from values.
- `logs-answer-questions.only-declared-log-events`: the type of the logger takes only declared events, or a test compares the names used with the names declared.
- `logs-answer-questions.event-list-is-generated`: a script generates the list again and fails when it differs from the one that is there.
- `logs-answer-questions.trace-id-on-every-line`: a test runs one of each kind of entry point with a captured log and expects a trace id on every line.
- `logs-answer-questions.trace-id-follows-started-work`: a test starts a job from a request and expects the same trace id on both.
- `logs-answer-questions.shared-details-only-for-logging`: a lint fails any read of them outside the code that writes the log.
- `logs-answer-questions.system-names-what-started-it`: a test runs a scheduled task and expects "system" and the name of the schedule on its lines.
- `logs-answer-questions.person-or-system-is-said`: a test runs one of each kind of entry point and fails on a line without the field.
- `logs-answer-questions.line-says-its-trigger`: a test runs one of each kind of entry point and expects its trigger from a fixed list.
- `logs-answer-questions.line-says-its-entry-point`: a test runs one of each kind of entry point and expects its name on the lines.
- `logs-answer-questions.needed-errors-alert`: a test raises an error and expects it at the place that alerts.
- `logs-answer-questions.the-rest-stays-in-the-technical-log`: the same test expects every other level only in the technical log.

## Needs review

- `logs-answer-questions.decision-and-outcome`: read each new line and ask what was decided; "started", "processing" and "done" answer nothing.
- `logs-answer-questions.question-known-first`: ask the author which question the line answers and who will ask it.
- `logs-answer-questions.one-meaning-per-level`: hold the level of each new line against its meaning; a script can print the new lines grouped by level.
- `logs-answer-questions.problem-logged-by-its-handler`: follow a caught problem upwards and count the places that log it.
- `logs-answer-questions.one-line-for-many-items`: look at the log lines inside loops, and at what a run over many items writes at its end.
- `logs-answer-questions.only-unusual-items-get-a-line`: look at each log line inside a loop: is it reached only for an item someone may ask about?
- `logs-answer-questions.declared-by-its-module`: a new log event is declared in the module whose decision it is, with its fields.
- `logs-answer-questions.shared-details-set-once`: look for a trace id, an actor or an account passed by hand to a log call.
- `logs-answer-questions.actor-is-the-checked-one`: ask where the actor in the log is taken from; the session alone is the wrong answer when somebody acts for another.
- `logs-answer-questions.people-by-id-only`: read the fields of each new log event; a script can fail on field names like name, email, phone and address.
- `logs-answer-questions.never-shown-to-users`: ask of each history or activity a user can see where it is read from; the log is the wrong answer.

## Not worth enforcing

(none)
