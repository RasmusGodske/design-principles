---
type: lookup-reference
title: component-packages.replaced-copies-deleted
description: The question a reviewer asks about the rule component-packages.replaced-copies-deleted, and why it exists.
---

# component-packages.replaced-copies-deleted

The hand-rolled copies a new generic component replaces are deleted in the same change, or marked deprecated.

## What it checks

A reviewer greps for the copies the component was meant to replace.

## Why

A component whose consumers have not moved is not done.
