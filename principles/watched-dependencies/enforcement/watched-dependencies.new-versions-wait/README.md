---
type: lookup-reference
title: watched-dependencies.new-versions-wait
description: What a mechanical check of the rule watched-dependencies.new-versions-wait, and why it exists.
---

# watched-dependencies.new-versions-wait

A new version is not taken in until it is 14 days old, except a security fix, which is taken in at once.

## What it checks

Does the update tooling hold a new version back for 14 days after its release, and let a security fix through at once?

## Why

Most broken or hijacked releases are found and withdrawn within days. Waiting is cheap protection; a fix for a known vulnerability is the reason to hurry.
