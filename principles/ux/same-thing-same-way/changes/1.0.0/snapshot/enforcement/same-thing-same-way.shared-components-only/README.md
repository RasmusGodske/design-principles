---
type: lookup-reference
title: same-thing-same-way.shared-components-only
description: What a mechanical check of the rule same-thing-same-way.shared-components-only looks at, and why it exists.
---

# same-thing-same-way.shared-components-only

A page is built from the project's shared components, not from raw building blocks of its own.

## What it checks

A lint over the page files: a raw building block the platform offers (a plain button, field, select, table, dialog) is allowed only inside the shared components. A page, or a component outside the shared ones, that writes one fails.

## Why

The one-off button is the first step away from consistency, and the next builder copies it. A note asking builders to reuse is easy to skip; a failing check is not.
