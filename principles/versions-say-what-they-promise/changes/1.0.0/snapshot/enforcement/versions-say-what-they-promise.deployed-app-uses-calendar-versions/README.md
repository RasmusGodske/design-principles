---
type: lookup-reference
title: versions-say-what-they-promise.deployed-app-uses-calendar-versions
description: What a mechanical check of the rule versions-say-what-they-promise.deployed-app-uses-calendar-versions, and why it exists.
---

# versions-say-what-they-promise.deployed-app-uses-calendar-versions

A deployed app that nothing depends on carries a calendar version, year, month, day and a counter for that day, as in 2026.12.14.3.

## What it checks

Does the version of a deployed app match year, month, day and a counter (a pattern check on the tag), and does the counter restart each day?

## Why

Nobody decides whether to take an upgrade of an app by its number; what a person asks is when it was built.
