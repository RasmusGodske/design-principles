---
type: lookup-reference
title: versions-say-what-they-promise.versions-only-go-up
description: What a mechanical check of the rule versions-say-what-they-promise.versions-only-go-up, and why it exists.
---

# versions-say-what-they-promise.versions-only-go-up

Each new version is higher than every earlier one, so two releases never collide.

## What it checks

Does the pipeline compare the new version with the latest existing tag and refuse to release one that is not higher, or one that already exists?

## Why

Two releases that collide, or a number that goes down, make "newer" unanswerable.
