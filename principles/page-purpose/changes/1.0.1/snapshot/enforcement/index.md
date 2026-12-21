---
type: index
title: Page Purpose — enforcement
description: How each rule of Page Purpose can be checked, sorted into easy to check mechanically, needs review, and not worth enforcing.
---

# Page Purpose — enforcement

These are suggestions, never implementations: each page shows the shape of a check, and a project decides what to build and where to run it. Every rule of the principle is sorted once below.

## Easy to check mechanically

- `page-purpose.exists`: a script lists the pages and modals (from the route list, or the folders that hold pages) and fails on one with no purpose beside it.
- `page-purpose.complete`: the same script reads each purpose and fails when who, the job or the numbered reasons are missing or empty.

## Needs review

- `page-purpose.prominence-follows-priority`: a reviewer looks at a picture of the page at each size it is used at, and checks that the first reason is the first thing found and that nothing on it serves no reason.
- `page-purpose.one-job`: a reviewer reads the reasons and asks whether one job covers them all.

## Not worth enforcing

(none)
