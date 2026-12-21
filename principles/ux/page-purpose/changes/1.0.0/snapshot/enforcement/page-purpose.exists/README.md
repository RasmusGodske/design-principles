---
type: lookup-reference
title: page-purpose.exists
description: What a mechanical check of the rule page-purpose.exists looks at, and why it exists.
---

# page-purpose.exists

Every page and modal has a written purpose kept next to it, where anyone opening the page's code finds it.

## What it checks

List every page and modal the project has, from the route list or from the folders that hold them, and look beside each for its purpose in the place the project chose (a block at the top of the file, or a file in the page's folder). A page with none fails.

## Why

A purpose that is not written down is not read: the builder copies the nearest page instead, and the reviewer has nothing to hold the page against.
