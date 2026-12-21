---
type: lookup-reference
title: 'every-action-through-a-service.scope-in-the-name: what it checks'
description: 'Authorization functions are named `may_<verb>_any_<thing>` for a kind of action or `may_<verb>_this_<thing>` for one record.'
---

# every-action-through-a-service.scope-in-the-name

## What it checks

Every public function of an authorization service matches the `may_<verb>_any_<thing>` or `may_<verb>_this_<thing>` pattern (in the language's casing).

## Why

A name without its scope hides whether the check is about all records or one.
