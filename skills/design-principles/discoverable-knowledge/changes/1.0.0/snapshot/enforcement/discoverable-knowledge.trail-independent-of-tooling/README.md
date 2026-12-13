---
type: lookup-reference
title: discoverable-knowledge.trail-independent-of-tooling
description: The question a reviewer asks about the rule discoverable-knowledge.trail-independent-of-tooling, and why it exists.
---

# discoverable-knowledge.trail-independent-of-tooling

The trail never references or depends on a coding agent's own configuration files.

## What it checks

A reviewer checks the dependency runs one way: tooling may read the trail, never the reverse.

## Why

Swapping the agent or tool must not break the documentation.
