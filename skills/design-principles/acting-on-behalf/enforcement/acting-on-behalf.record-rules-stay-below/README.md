---
type: lookup-reference
title: 'acting-on-behalf.record-rules-stay-below: what it checks'
description: 'A rule that would stop every actor equally, even one permitted everything, lives in the base service and not in the on-behalf service.'
---

# acting-on-behalf.record-rules-stay-below

## What it checks

If this actor were permitted everything, would this rule in the on-behalf service still stop them? Then it is a record rule and belongs below.

## Why

A record rule left in the on-behalf service is skipped by everything that calls the base service directly.
