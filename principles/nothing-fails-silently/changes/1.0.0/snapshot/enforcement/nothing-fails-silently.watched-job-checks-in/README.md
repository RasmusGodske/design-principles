---
type: lookup-reference
title: nothing-fails-silently.watched-job-checks-in
description: The question a reviewer asks about the rule nothing-fails-silently.watched-job-checks-in, and why it exists.
---

# nothing-fails-silently.watched-job-checks-in

A watched job checks in every run, and a missing check-in alerts.

## What it checks

Does each watched job send a check-in at the end of a run, and does the monitor alert when it is late?

## Why

A job that never starts raises no error.
