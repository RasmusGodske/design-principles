---
type: lookup-reference
title: deep-modules.what-it-hides
description: "does the README name the complexity that would reappear in callers if the module were deleted?"
---

# deep-modules.what-it-hides

> A module’s README says what the module hides, not only what it contains.

## What it checks

A reviewer asks: if I removed this module, what complexity would reappear in its callers, and does the README say so in a paragraph? A README that lists contents instead of hidden behaviour fails.

## Why

The README is the deletion test written down; a module that cannot say what it hides is shallow.
