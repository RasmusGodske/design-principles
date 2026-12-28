---
type: lookup-reference
title: anything-can-be-rebuilt.finished-when-the-check-passes
description: What a mechanical check of the rule anything-can-be-rebuilt.finished-when-the-check-passes looks at, and why it exists.
---

# anything-can-be-rebuilt.finished-when-the-check-passes

A rebuild is finished when a written check has passed.

## What it checks

One command in the repository, run by the rebuild and by the rehearsal. It asks what a user would: each system answers, a test sign-in works, and something that was saved before can be read.

## Why

"Everything is running" is what the platform thinks of itself. The users find out the rest.

## A breach, and the known exceptions

A rebuild that is called finished because all programs run. A check that looks only at whether something answers, in a system that has data.

## The baseline

None.

## Proving the check works

Leave the old key out and let the system make itself a new one. Everything comes up and answers, and only the check can see that what was saved before cannot be read. It must fail.
