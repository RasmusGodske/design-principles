---
type: lookup-reference
title: watched-dependencies.exception-has-reason-and-end-date
description: What a mechanical check of the rule watched-dependencies.exception-has-reason-and-end-date, and why it exists.
---

# watched-dependencies.exception-has-reason-and-end-date

Every exception to these rules, every ignored finding included, states a reason and an end date.

## What it checks

Is every ignore in the scan, the update tooling and the pipeline (an allow-list entry, an ignored finding, a held-back version) written with a reason and an end date, and does the check refuse one that has neither?

## Why

An ignore without a reason cannot be reviewed; one without a date stays forever by accident.
