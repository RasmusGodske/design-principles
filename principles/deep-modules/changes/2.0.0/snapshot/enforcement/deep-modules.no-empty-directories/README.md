---
type: lookup-reference
title: deep-modules.no-empty-directories
description: "an empty directory in the source tree fails"
---

# deep-modules.no-empty-directories

> No directory in the source tree is empty.

## What it checks

Fails on any directory with no file beneath it, which is what scaffolding for a role nobody needed looks like.

## Why

Empty scaffolding signals nothing, quietly becomes noise, and invites the next person to fill it for no reason.
