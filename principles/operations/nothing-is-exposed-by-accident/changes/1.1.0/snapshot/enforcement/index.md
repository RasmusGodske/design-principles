---
type: index
title: Nothing Is Exposed by Accident — enforcement
description: How each rule of Nothing Is Exposed by Accident can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing. One generated list of all entrances, a pull request that says what becomes public, and a test that stands outside.
---

# Nothing Is Exposed by Accident — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it.

**Three things carry most of it.** One list of every entrance, generated and never written by hand, so that an audit is reading a page. A pull request that says in plain words what becomes public. And a test that stands outside and tries what is not on the list.

## Easy to check mechanically

- `nothing-is-exposed-by-accident.every-way-in-is-an-entrance`: compare the list of entrances with everything that has an address, and fail when something is missing from the list.
- `nothing-is-exposed-by-accident.unwritten-is-shut`: from outside, try everything that is not on the list, and fail when something answers.
- `nothing-is-exposed-by-accident.says-from-where`: refuse an entrance without the answer, in the pull request.
- `nothing-is-exposed-by-accident.says-who-is-checked`: refuse an entrance without the answer, and ask each guarded one without a name.
- `nothing-is-exposed-by-accident.public-is-approved`: a pull request that adds a public entrance says so at the top, and waits for the person who may approve it.

## Needs review

- `nothing-is-exposed-by-accident.check-stands-in-front`: if the system had a fault in its own sign-in, what could a stranger reach?
- `nothing-is-exposed-by-accident.every-request-has-a-name`: pick a change from last week: who made it, seen from the log alone?
- `nothing-is-exposed-by-accident.systems-have-own-accounts`: whose name is in the log when one system calls another?
- `nothing-is-exposed-by-accident.one-source-of-names`: take a test person out: which doors still open, and for how long?
- `nothing-is-exposed-by-accident.safe-is-easiest`: give an agent that knows nothing the task of adding a system: which way does it take?

## Not worth enforcing

(none)
