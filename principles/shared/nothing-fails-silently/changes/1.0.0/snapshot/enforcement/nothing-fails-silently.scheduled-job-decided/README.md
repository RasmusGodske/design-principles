---
type: lookup-reference
title: nothing-fails-silently.scheduled-job-decided
description: What a mechanical check of the rule nothing-fails-silently.scheduled-job-decided, and why it exists.
---

# nothing-fails-silently.scheduled-job-decided

Every scheduled job is either watched or marked as not worth watching, with the reason.

## What it checks

Is every scheduled job (cron entries, scheduled pipeline runs, queue schedules) on the errors page as watched or as not watched with a reason?

## Why

A job nobody decided about is one nobody will notice stopping.
