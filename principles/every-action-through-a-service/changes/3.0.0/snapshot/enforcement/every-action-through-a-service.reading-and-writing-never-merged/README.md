---
type: lookup-reference
title: 'every-action-through-a-service.reading-and-writing-never-merged: what it checks'
description: 'A service performs one kind of action: it reads or it creates or it updates or it deletes.'
---

# every-action-through-a-service.reading-and-writing-never-merged

## What it checks

A query service never writes or calls a writing service; creation, update and deletion services are separate classes and do not call each other's actions.

## Why

A service that both reads and writes, or both creates and updates, has no clear name and no single place to change.
