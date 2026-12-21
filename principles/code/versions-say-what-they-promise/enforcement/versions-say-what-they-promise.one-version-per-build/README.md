---
type: lookup-reference
title: versions-say-what-they-promise.one-version-per-build
description: What a mechanical check of the rule versions-say-what-they-promise.one-version-per-build, and why it exists.
---

# versions-say-what-they-promise.one-version-per-build

Every build gets exactly one version, set by the pipeline and never typed by hand.

## What it checks

Where does the number of a release come from? Is it written by the pipeline (from a tag, the date or the change notes), or is there a file a person edits before each release?

## Why

A hand-typed number is forgotten, changed twice or copied wrong, and then the version no longer says what was built.
