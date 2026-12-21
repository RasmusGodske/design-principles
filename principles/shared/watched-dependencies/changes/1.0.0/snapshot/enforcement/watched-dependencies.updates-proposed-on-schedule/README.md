---
type: lookup-reference
title: watched-dependencies.updates-proposed-on-schedule
description: What a mechanical check of the rule watched-dependencies.updates-proposed-on-schedule, and why it exists.
---

# watched-dependencies.updates-proposed-on-schedule

A bot proposes updates for every kind of dependency on a schedule, grouped.

## What it checks

Is there an update bot configuration that covers libraries, images and pipeline steps, runs on a schedule, and groups its proposals?

## Why

An update nobody is prompted to look at is not taken in. A schedule makes the work regular, and grouping keeps it to one review a week.
