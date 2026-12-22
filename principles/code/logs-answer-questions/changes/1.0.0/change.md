---
description: A new principle, Logs Answer Questions - what is worth a log line, what its level means, and what every line carries, so that a log answers the questions people ask later.
---

## What changed

A new principle, Logs Answer Questions. A line states a decision and its outcome, and answers a question somebody will ask. Levels have one meaning each. A problem is logged once, by whoever handles it. Work over many items writes one line. Every line has a declared name with its details as fields, and carries its trace, who acted, how the work arrived and which code took it in. People appear as ids only, errors that need someone alert someone, and no line is shown to users. A neutral example shows one night of a library's log.

## Why

What to log was left open, so lines are added at random: many say that the code ran, few say what it decided. The log grows, and the question is still unanswered.

## How to migrate

1. Add a coverage file for each rule (`design-principles coverage init`).
2. Set the trace id, the actor or "system", the trigger and the entry point once, at every kind of entry point, and let them travel with queued work. This helps every line that already exists.
3. Turn debug lines off in production, and see that errors alert somebody.
4. Give each module a place to declare its log events, and generate the list from it.
5. Put today's log calls without a declared event on a list that only shrinks, and convert them when their code is touched.
6. Start with the lines there are most of: usually a line for every row, or one that says that something ran. Remove them or replace them with one line for the run.

## How to enforce

Most of what every line carries can be tested once for each kind of entry point. A lint covers the declared events, the fields and the reads of the shared details. Whether a line is worth writing, and whether its level is right, needs review. The enforcement pages give the ideas; none is built yet.
