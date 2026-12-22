---
type: lookup-reference
title: logs-answer-questions.actor-is-the-checked-one
description: The question a reviewer asks about the rule logs-answer-questions.actor-is-the-checked-one, and why it exists.
---

# logs-answer-questions.actor-is-the-checked-one

Where a person acts, the actor in the log is the one the code checked, including on whose behalf.

## What it checks

Where does the actor on a log line come from? From the actor that was resolved and checked, with the person it acts for, and not from a session read a second time.

## Why

With support staff acting for a member, the session and the checked actor are two people, and the log must not name the wrong one.
