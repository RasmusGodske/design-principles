---
type: lookup-reference
title: deep-modules.deletion-test
description: "if this module were deleted, would the complexity reappear in several callers, or vanish?"
---

# deep-modules.deletion-test

> Deleting a module would make several callers carry the work it hides.

## What it checks

A reviewer asks: imagine deleting the module. If complexity vanishes, it is a pass-through and should not exist. If it reappears across the callers, it earns its place. Applied to the family as a whole, never to one member.

## Why

Depth is leverage at the interface; lines of code are not depth. This is the single most useful diagnostic, and it needs judgment.
