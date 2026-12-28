---
type: lookup-reference
title: Failures Stay Contained — rules
description: Every rule of Failures Stay Contained, each as one statement with its stable key.
---

# Failures Stay Contained — rules

A system is something that people use and that could be removed alone. A space is the part of the platform that belongs to one system. What can be used up is at least memory, processor time and disk.

## Rules

- `failures-stay-contained.own-space`: Each system runs in a space of its own.
- `failures-stay-contained.shared-parts-are-listed`: What several systems share is written on a list, each part with its reason.
- `failures-stay-contained.no-way-unless-described`: A system cannot reach another system, unless that way is described.
- `failures-stay-contained.own-credentials`: The credentials of one system open nothing that belongs to another.
- `failures-stay-contained.each-has-a-ceiling`: Each system has a ceiling on each thing it can use up.
- `failures-stay-contained.platform-keeps-room`: The platform keeps room for itself that no system can take.
- `failures-stay-contained.walls-come-with-the-space`: Every space is made from one template that brings the walls.
- `failures-stay-contained.cannot-change-own-walls`: A system cannot change its own walls.
- `failures-stay-contained.walls-are-tried`: A test on a schedule tries to get through the walls.

## Retired

None yet.
