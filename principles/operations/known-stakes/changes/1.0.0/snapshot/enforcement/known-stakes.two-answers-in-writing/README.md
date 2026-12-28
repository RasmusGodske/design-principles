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
