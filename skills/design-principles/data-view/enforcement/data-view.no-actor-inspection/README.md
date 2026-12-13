---
type: lookup-reference
title: 'data-view.no-actor-inspection: what it checks'
description: 'A data view only passes the actor on and never reads the actor''s role or relationships.'
---

# data-view.no-actor-inspection

## What it checks

Inside a data view the actor appears only as an argument passed on; no property read, no method call on it.

## Why

An "if the actor is an admin" in a data view gives the visibility rule a second home.
