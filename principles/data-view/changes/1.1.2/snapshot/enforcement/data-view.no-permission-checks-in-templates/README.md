---
type: lookup-reference
title: 'data-view.no-permission-checks-in-templates: what it checks'
description: 'A template renders what arrived and contains no role or permission check.'
---

# data-view.no-permission-checks-in-templates

## What it checks

Templates do not read roles, permissions or the actor; they test only whether a received part is present.

## Why

Each such check is a visibility rule the on-behalf services should have applied, and a second list to keep in step.
