---
type: lookup-reference
title: versions-say-what-they-promise.version-leads-to-code
description: What a mechanical check of the rule versions-say-what-they-promise.version-leads-to-code, and why it exists.
---

# versions-say-what-they-promise.version-leads-to-code

Each version leads back to its exact code through a tag or a commit.

## What it checks

For a version taken from a released build, does a tag or a commit exist that names it, and does the tag point at the code that was built?

## Why

From a bug report's version you must reach the same files that were built, in one step.
