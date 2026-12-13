---
type: lookup-reference
title: 'data-view.shared-frame-built-once: what it checks'
description: 'A frame shared by sections (header, tab bar) is built once by one small builder that only asks on-behalf services.'
---

# data-view.shared-frame-built-once

## What it checks

Is the shared frame built in one place that, like a data view, only asks on-behalf services, and is it embedded by every section rather than rebuilt?

## Why

A frame built per section drifts, and a frame that decides visibility is a second home for the rule.
