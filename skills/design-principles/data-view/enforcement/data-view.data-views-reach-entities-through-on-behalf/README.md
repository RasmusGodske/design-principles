---
type: lookup-reference
title: 'data-view.data-views-reach-entities-through-on-behalf: what it checks'
description: 'A data view reaches every entity, its own included, only through that entity''s on-behalf services.'
---

# data-view.data-views-reach-entities-through-on-behalf

## What it checks

Data views depend only on on-behalf services (and the shared frame builder), never on base services, stored records or the database.

## Why

Visibility is decided by the on-behalf services; a data view that goes around them decides it by accident.
