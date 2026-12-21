---
type: lookup-reference
title: versions-say-what-they-promise.depended-on-uses-semantic-versions
description: The question a reviewer asks about the rule versions-say-what-they-promise.depended-on-uses-semantic-versions, and why it exists.
---

# versions-say-what-they-promise.depended-on-uses-semantic-versions

Something others depend on carries a semantic version, whose major, minor and patch promise what a dependant may expect.

## What it checks

For each thing other projects depend on, is its version `major.minor.patch`, and does a change that can break a dependant raise the major?

## Why

A dependant decides from the number whether an upgrade is safe to take; a number that promises nothing takes that decision away.
