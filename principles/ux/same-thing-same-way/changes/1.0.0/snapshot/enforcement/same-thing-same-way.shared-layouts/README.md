---
type: lookup-reference
title: same-thing-same-way.shared-layouts
description: What a mechanical check of the rule same-thing-same-way.shared-layouts looks at, and why it exists.
---

# same-thing-same-way.shared-layouts

Every page uses one of the project's shared page layouts.

## What it checks

For every page, look at its outermost frame: it is one of the shared layouts (a list layout, a single-thing layout, a working-surface layout, whatever the project has). A page that builds its own frame fails.

## Why

A page with its own frame puts its title, actions and parts somewhere new, and every page after it has something different to copy.
