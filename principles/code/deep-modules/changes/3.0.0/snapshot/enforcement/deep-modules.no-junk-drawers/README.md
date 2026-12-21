---
type: lookup-reference
title: deep-modules.no-junk-drawers
description: "a folder with a junk-drawer name anywhere in the source tree fails"
---

# deep-modules.no-junk-drawers

> No folder named helpers, util, common, shared or misc exists anywhere in the source tree.

## What it checks

Fails on any directory whose name is one of helpers, util(s), common, shared, misc, at any depth.

## Why

Code lands in these folders because nobody decided who owns it, and more follows; the name itself is the signal to stop and find the owning module.
