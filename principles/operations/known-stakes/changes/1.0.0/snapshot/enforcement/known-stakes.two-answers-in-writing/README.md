---
type: lookup-reference
title: known-stakes.two-answers-in-writing
description: What a mechanical check of the rule known-stakes.two-answers-in-writing looks at, and why it exists.
---

# known-stakes.two-answers-in-writing

A system has a stakes file that says how long it may be down and how much recent data it may lose.

## What it checks

Every system that runs has a stakes file, and both answers in it are filled in with something the check can read. "Everything" is an answer, and an empty field is not.

## Why

Unanswered questions are answered anyway, by whoever builds the thing, and found out on the day it is down.

## A breach, and the known exceptions

A folder of a system that is declared to run, without a stakes file beside it. A file with one answer. An answer such as "always", which cannot be compared with anything. "Everything" and "nothing" are answers and pass.

## The baseline

Systems that ran before the rule are listed once, by name. A new system without a file fails, and so does a name left on the list after its file was written. Writing the file takes a few minutes, so the list should be empty within days.

## Proving the check works

It must fail for a system folder with no file, for a file where `may-lose` is missing, and for `may-be-down: always up`. It must pass for a file that says `may-lose: everything`. It must also fail when it finds no systems at all, since that means it looked in the wrong place.
