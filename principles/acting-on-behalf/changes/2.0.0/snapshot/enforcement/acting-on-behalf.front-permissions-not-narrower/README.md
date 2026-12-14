---
type: lookup-reference
title: 'acting-on-behalf.front-permissions-not-narrower: what it checks'
description: 'A platform permission list in front of an on-behalf service allows at least what the on-behalf service allows.'
---

# acting-on-behalf.front-permissions-not-narrower

## What it checks

Is there a permission list in front (routes, middleware) that is narrower than the on-behalf service? Then it is a second list of who sees what.

## Why

A narrower front list keeps the on-behalf service's answer from ever reaching the actor.
