---
type: lookup-reference
title: 'data-view.decide-now-fetch-later: what it checks'
description: 'When a section must be shown before its data loads, the cheap "may this actor see it" answer is fetched immediately and only the contents are deferred.'
---

# data-view.decide-now-fetch-later

## What it checks

For a tab or placeholder shown before its data arrives, is existence answered up front by the cheap check, with only the loading deferred?

## Why

A page that shows a section and later removes it tells the actor it was there.
