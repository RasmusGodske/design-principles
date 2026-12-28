---
type: index
title: Failures Stay Contained — enforcement
description: How each rule of Failures Stay Contained can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing, with the order to build them in.
---

# Failures Stay Contained — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it.

Build the template of a space first, since it brings most of the walls, and then the test that tries them. The other checks find a wall that is missing. Only the test finds one that is there and does not hold.

## Easy to check mechanically

- `failures-stay-contained.walls-are-tried`: from one space, every way into another is tried and must be refused.
- `failures-stay-contained.no-way-unless-described`: the walls stand on both sides, and every opening names who may come.
- `failures-stay-contained.each-has-a-ceiling`: a program that takes all it can is stopped at the ceiling of its own space.
- `failures-stay-contained.cannot-change-own-walls`: with the system's own access, and with a person's, a wall cannot be taken down.
- `failures-stay-contained.walls-come-with-the-space`: every space is held against the template.
- `failures-stay-contained.own-credentials`: with the credentials of one system, a read in another is refused.
- `failures-stay-contained.platform-keeps-room`: the ceilings, added up, against what the servers have.

## Needs review

- `failures-stay-contained.own-space`: does anything of two systems live in one space?
- `failures-stay-contained.shared-parts-are-listed`: is every shared part on the list, with a reason that still holds?

## Not worth enforcing

(none)
