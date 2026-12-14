---
type: lookup-reference
title: Watched Dependencies — rules
description: Every rule of Watched Dependencies, each as one statement with its stable key.
---

# Watched Dependencies — rules

## Rules

- `watched-dependencies.pinned-exactly`: Every dependency is pinned to one exact version: a library by a lock file, an image or a pipeline step by a digest or a commit, never by a name that can move.
- `watched-dependencies.system-packages-pinned-or-minimal`: System packages added on top of a base image are pinned or kept to the few the image cannot do without.
- `watched-dependencies.updates-proposed-on-schedule`: A bot proposes updates for every kind of dependency on a schedule, grouped.
- `watched-dependencies.updates-taken-promptly`: An update proposal is taken in or answered promptly and never left waiting.
- `watched-dependencies.new-versions-wait`: A new version is not taken in until it is 14 days old, except a security fix, which is taken in at once.
- `watched-dependencies.known-vulnerability-fails-the-build`: A known vulnerability in a dependency fails the build.
- `watched-dependencies.scan-runs-on-schedule`: The vulnerability scan also runs on a schedule, so a vulnerability published while nobody pushes is caught.
- `watched-dependencies.stale-updates-flagged`: The scheduled run flags update proposals that have been open too long.
- `watched-dependencies.exception-has-reason-and-end-date`: Every exception to these rules, every ignored finding included, states a reason and an end date.
- `watched-dependencies.expired-exception-fails-the-build`: An exception whose end date has passed fails the build again.
- `watched-dependencies.direct-dependency-has-record`: Every direct dependency has a record of why it is there and that it was checked before it was added.

## Retired

None yet.
