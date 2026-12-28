---
type: index
title: Anything Can Be Rebuilt — enforcement
description: How each rule of Anything Can Be Rebuilt can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing, with the one rehearsal that proves most of them.
---

# Anything Can Be Rebuilt — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it.

One scheduled job proves most of the rules at once: it builds everything in an empty place, runs the check, writes down the time and removes it all again. Somebody is told only when a step fails or it took too long. Now and then it is made to fail on purpose.

## Easy to check mechanically

- `anything-can-be-rebuilt.rehearsed-on-a-schedule`: the newest rehearsal that passed is not older than the project has decided.
- `anything-can-be-rebuilt.nothing-else-is-needed`: the rehearsal starts with those three and nothing else, and comes up.
- `anything-can-be-rebuilt.a-program-does-the-steps`: the rehearsal is one command.
- `anything-can-be-rebuilt.finished-when-the-check-passes`: the check must fail when something is missing on purpose.
- `anything-can-be-rebuilt.cannot-reach-what-is-in-use`: from the place of the rehearsal, the addresses that are in use are tried and must not answer.
- `anything-can-be-rebuilt.time-taken-is-time-promised`: the time in the stakes file, against the time of the last rehearsal.
- `anything-can-be-rebuilt.one-system-alone`: one system, picked in turn, is built in a place where the others are not.

## Needs review

- `anything-can-be-rebuilt.nothing-needed-lives-there`: if everything were down, could each thing on the list still be opened?
- `anything-can-be-rebuilt.outside-needs-are-listed`: what did the last rehearsal not try, and does the list say whom to ask?

## Not worth enforcing

(none)
