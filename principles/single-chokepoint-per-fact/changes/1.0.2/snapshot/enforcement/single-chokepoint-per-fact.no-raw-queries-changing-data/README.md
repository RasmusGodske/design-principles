---
type: lookup-reference
title: 'single-chokepoint-per-fact.no-raw-queries-changing-data: what it checks'
description: 'Raw queries never change stored data outside the owning service and its migrations.'
---

# single-chokepoint-per-fact.no-raw-queries-changing-data

## What it checks

Raw database statements that insert, update or delete appear only inside owning services and migration files.

## Why

"Just this once" fixes become a second, informal version of the rules.
