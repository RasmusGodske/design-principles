---
description: A new principle: nothing you depend on goes unwatched; dependencies are pinned exactly, updated by a bot on a schedule after a waiting period, scanned on every build and on a timer, excepted only with a reason and an end date, and recorded one by one.
---

## What changed

A new principle, Watched Dependencies, with eleven rules. It covers anything you did not write that runs your code: libraries, container base images and their system packages, pipeline steps, and pinned tools. Everything is pinned to one exact version; a bot proposes grouped updates on a schedule; updates are taken in promptly; a new version waits 14 days, a security fix does not; a known vulnerability fails the build, and the same scan runs on a schedule and flags proposals left open too long; every exception carries a reason and an end date and fails the build once it has passed; every direct dependency has a record of why it is there and that it was checked.

## Why

A dependency checked once, when it was added, protects nothing two years later. The safety is in the checks that keep running.

## How to migrate

1. Add a coverage file for each of the eleven rules (`design-principles coverage init`).
2. Pin what is movable: pipeline steps by commit, images by digest, libraries by a committed lock file.
3. Set up the update bot with a schedule, grouping and a 14-day age; let green patch and minor proposals merge by themselves if the project allows it.
4. Run a vulnerability scan on every build and on a timer, failing on a finding; list each exception with a reason and an end date.
5. Write the record of each direct dependency and a check that the records and the dependency list match.

## How to enforce

All rules except `watched-dependencies.system-packages-pinned-or-minimal` and `watched-dependencies.updates-taken-promptly` can be checked mechanically; the enforcement pages give the idea per stack, none built yet.
