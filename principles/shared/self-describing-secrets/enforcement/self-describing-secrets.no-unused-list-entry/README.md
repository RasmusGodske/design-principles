---
type: lookup-reference
title: self-describing-secrets.no-unused-list-entry
description: What a mechanical check of the rule self-describing-secrets.no-unused-list-entry, and why it exists.
---

# self-describing-secrets.no-unused-list-entry

Nothing on the list is unused.

## What it checks

Does every entry on the list appear in a pipeline definition or in the configuration?

## Why

A list that only grows stops being believed, and an unused secret is exposure for nothing.
