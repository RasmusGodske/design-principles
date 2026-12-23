---
type: index
title: Operators Can Look — enforcement
description: How each rule of Operators Can Look can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing, with the drill that shows whether looking is enough.
---

# Operators Can Look — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it.

The tests of what must be refused, and of what must not be shown, are quick and can run on a schedule against the real system, since they change nothing when they pass. Where a refused attempt would do harm if it were not refused, aim it at something made for the test.

## Easy to check mechanically

- `operators-can-look.operators-look-without-asking`: three questions with each operator's own access, each answered.
- `operators-can-look.looking-changes-nothing`: a test tries to change something with the access, and must be refused.
- `operators-can-look.no-secret-values-shown`: a made-up value planted as a secret is found nowhere the access can read.
- `operators-can-look.no-personal-data-shown`: a search through the logs and the metrics for what looks like a person finds nothing.
- `operators-can-look.enough-to-find-the-cause`: the drill, below.

## Needs review

- `operators-can-look.each-operator-has-own-access`: read the list of who can look: does each entry name one person or one agent, and would the record of questions show that name?

## Not worth enforcing

(none)

## The drill

This one belongs with the scheduled drills, not in every build: a few times a year, and after a large change.

1. In a place where it hurts nobody, break one thing. Something ordinary: a full disk, a wrong setting, a query that holds a table.
2. Give somebody who did not break it, a person or an agent, only the access for looking and the written guide, and the complaint a user would make.
3. They name the cause, or say what they could not see. Write down how long it took.
4. Mend what was missing in the access, the tools or the guide. Explaining it to them mends nothing for the next one.
